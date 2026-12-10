/* cloud.js — مزامنة اختيارية بين الأجهزة عبر كود ربط.
   بيقرأ ويكتب مفاتيح sync.js المسموحة بس. بيانات المرضى مش بتوصل هنا خالص. */
(function () {
  'use strict';
  /* لو الملف اتحمّل مرتين (سكربت ثابت + تحميل sync.js) نعمل نسخة واحدة بس */
  if (window.MHCloud) return;

  var CFG = {
    apiKey: 'AIzaSyDwIczLJiUO25SzJCtPK2UdNRXmljvizYk',
    authDomain: 'study-sync-e0c16.firebaseapp.com',
    projectId: 'study-sync-e0c16',
    storageBucket: 'study-sync-e0c16.firebasestorage.app',
    messagingSenderId: '201566886099',
    appId: '1:201566886099:web:9bbe41a1de52a367df1c26'
  };
  var SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var HOME = 'mh:home';           /* الكود المحفوظ على الجهاز */
  var CODE_LEN = 10;               /* طول كود الخزنة القديم (للتوافق) */
  var KEY_LEN = 24;                /* مفتاح الخزنة الجديد: عشوائي وطويل، مش بيتكتب */
  var LINK_LEN = 8;                /* كود الربط القصير */
  var LINK_TTL = 10 * 60 * 1000;   /* صلاحية كود الربط: 10 دقايق */
  var ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; /* من غير 0/O و1/I */
  var BOOT_MS = 15000;             /* أقصى وقت للاتصال بالسحابة قبل ما نعلن إنه واقف */
  var WATCH_MS = 20000;            /* أقصى وقت من غير أي رد بعد ما نطلب الخزنة */
  var BUSY_MS = 45000;             /* سقف لأي عملية: مفيش زرار يفضل مقفول للأبد */
  var DEAD = 'mh:home:dead';       /* كود خزنة مش متاحة: بنحفظه للمرجع بس */

  var st = { state: 'off', code: null, uid: null, msg: 'مش متوصل', busy: false, diag: '' };
  var api = null;                 /* { db, doc, getDoc, setDoc, updateDoc, arrayUnion, onSnapshot } */
  var unsub = null;
  var pending = {};               /* مفاتيح محلية مستنية ترفع */
  var timer = null;

  function emit() {
    try { window.dispatchEvent(new CustomEvent('mh:cloud', { detail: status() })); } catch (e) {}
  }
  function status() {
    return { state: st.state, hasVault: !!st.code, uid: st.uid, msg: st.msg, busy: st.busy,
             diag: (st.diag || '') + (st.uid ? '' : ' · uid=none') };
  }
  function codeOf(err) {
    return (err && (err.code || err.message)) || 'خطأ';
  }
  /* كل عملية ليها سقف وقت: مفيش «بيتصل...» للأبد ومفيش زرار بيفضل مقفول */
  var busyTimer = null;
  function setBusy(on) {
    st.busy = !!on;
    clearTimeout(busyTimer);
    if (!on) return;
    busyTimer = setTimeout(function () {
      if (!st.busy) return;
      setBusy(false);
      st.state = 'error';
      st.msg = 'العملية واقفة من غير رد — جرّب تاني';
      st.diag = 'busy-timeout';
      emit();
    }, BUSY_MS);
  }
  function guard(p, ms, what) {
    return new Promise(function (res, rej) {
      var done = false;
      var t = setTimeout(function () {
        if (done) return; done = true;
        var e = new Error(what + ' واقف من غير رد');
        e.code = 'timeout';
        rej(e);
      }, ms);
      p.then(function (v) { if (done) return; done = true; clearTimeout(t); res(v); },
             function (e) { if (done) return; done = true; clearTimeout(t); rej(e); });
    });
  }
  function home() {
    try { return localStorage.getItem(HOME) || null; } catch (e) { return null; }
  }
  function setHome(c) {
    try { if (c) localStorage.setItem(HOME, c); else localStorage.removeItem(HOME); } catch (e) {}
  }
  function rnd(len) {
    /* crypto بس، مفيش Math.random كبديل: لو مش متاح نرفض */
    if (!(window.crypto && window.crypto.getRandomValues)) throw new Error('المتصفح مش بيدعم توليد عشوائي آمن');
    var out = '', buf = new Uint8Array(len);
    window.crypto.getRandomValues(buf);
    for (var j = 0; j < len; j++) out += ALPHABET[buf[j] % ALPHABET.length];   /* 256 = 8*32 فمفيش انحياز */
    return out;
  }
  function newKey() { return rnd(KEY_LEN); }
  function newLinkCode() { return rnd(LINK_LEN); }
  function validKey(c) { return c && (c.length === KEY_LEN || c.length === CODE_LEN); }
  function cleanCode(v) {
    return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function local() {
    return (window.MH_STATE && window.MH_STATE()) || {};
  }
  function apply(key, val, t) {
    if (window.MH_APPLY) return window.MH_APPLY(key, val, t);
    return false;
  }

  var bootP = null;
  function boot() {
    if (api) return Promise.resolve(api);
    if (!bootP) {
      bootP = guard(realBoot(), BOOT_MS, 'الاتصال بالسحابة').catch(function (err) {
        bootP = null;      /* نسيب فرصة لمحاولة تانية بدل ما نفضل معلّقين */
        throw err;
      });
    }
    return bootP;
  }
  function realBoot() {
    return Promise.all([
      import(SDK + 'firebase-app.js'),
      import(SDK + 'firebase-auth.js'),
      import(SDK + 'firebase-firestore.js')
    ]).then(function (m) {
      var appM = m[0], authM = m[1], dbM = m[2];
      var app = appM.getApps && appM.getApps().length ? appM.getApp() : appM.initializeApp(CFG);
      var auth = authM.getAuth(app);
      var db = dbM.initializeFirestore(app, {});
      /* كاش محلي: الكتابة بتتم أول ما النت يرجع */
      try {
        dbM.enableIndexedDbPersistence(db).catch(function () {});
      } catch (e) {}
      api = {
        db: db, auth: auth,
        ref: function (code) { return dbM.doc(db, 'vaults', code); },
        linkRef: function (code) { return dbM.doc(db, 'links', code); },
        deleteDoc: dbM.deleteDoc, serverTimestamp: dbM.serverTimestamp,
        Timestamp: dbM.Timestamp,
        signInAnon: authM.signInAnonymously,
        doc: dbM.doc, getDoc: dbM.getDoc, setDoc: dbM.setDoc,
        updateDoc: dbM.updateDoc, arrayUnion: dbM.arrayUnion,
        onSnapshot: dbM.onSnapshot, deleteField: dbM.deleteField
      };
      return authM.signInAnonymously(auth).then(function (cred) {
        st.uid = cred.user.uid;
        return api;
      });
    });
  }

  var attachTimer = null;
  /* خزنة قديمة/مش متاحة: بنسيب بيانات الجهاز مكانها وبنسيب الكود القديم للمرجع،
     وبنسيب المستخدم يعمل خزنة جديدة بدل ما الصفحة تفضل بتلف عليه للأبد */
  function dropDead(why) {
    var old = st.code || home();
    try { if (old) localStorage.setItem(DEAD, old); } catch (e) {}
    if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
    clearTimeout(attachTimer);
    setHome(null);
    st.code = null; st.state = 'off';
    st.msg = 'الخزنة القديمة مش متاحة (' + why + '). بياناتك على الجهاز زي ما هي — دوس «أنشئ خزنة على الجهاز ده» وهيتم نقلها لخزنة جديدة.';
    st.diag = 'vault-dead:' + why;
    emit();
  }
  function attach(code, fromSaved) {
    if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
    clearTimeout(attachTimer);
    st.code = code;
    var ref = api.ref(code);
    var answered = false;
    attachTimer = setTimeout(function () {
      if (answered || st.code !== code) return;
      st.state = 'error';
      st.msg = 'السحابة مش بترد — جرّب تاني';
      st.diag = 'snapshot-timeout';
      emit();
    }, WATCH_MS);
    unsub = api.onSnapshot(ref, function (snap) {
      answered = true; clearTimeout(attachTimer);
      if (!snap.exists()) { st.state = 'off'; st.msg = 'الكود مش موجود'; emit(); return; }
      var d = snap.data() || {};
      var data = d.data || {};
      /* خزنة من الجيل القديم (من غير members): مفيش جهاز جديد يقدر ينضم ليها،
         فبنقولها للمالك على طول بدل ما التاني يفضل يفشل في الربط */
      var mem = d.members;
      if (fromSaved && (!mem || !mem.length || mem.indexOf(st.uid) < 0)) {
        st.state = 'error';
        st.msg = 'الخزنة دي قديمة ومش بتقبل أجهزة جديدة. دوس «أنشئ خزنة على الجهاز ده» — بياناتك هتتنقل لخزنة جديدة، وبعدها اطلع كود ربط.';
        st.diag = 'vault-legacy';
        emit();
        return;
      }
      var n = 0;
      Object.keys(data).forEach(function (k) {
        var e = data[k] || {};
        if (apply(k, e.v == null ? null : e.v, e.t)) n++;
      });
      st.state = 'on'; st.msg = n ? 'اتزامن ' + n + ' مفتاح' : 'متزامن'; st.diag = ''; emit();
      /* لو اللقطة جاية من كتابتنا إحنا، مانرفعش تاني (كان بيعمل لوب كتابة مالوش آخر) */
      if (snap.metadata && snap.metadata.hasPendingWrites) return;
      pushNewer(data);   /* بس المفاتيح اللي على الجهاز ده أحدث من السحابة */
    }, function (err) {
      answered = true; clearTimeout(attachTimer);
      var c = (err && err.code) || 'خطأ';
      st.diag = 'snapshot:' + c;
      if (fromSaved && (c === 'permission-denied' || c === 'not-found')) { dropDead(c); return; }
      st.state = 'error';
      st.msg = 'مش قادر أوصل: ' + c;
      emit();
    });
  }

  function pushLocal(all) {
    if (!api || !st.code || !st.uid) return;
    var loc = local();
    var batch = {};
    var any = false;
    Object.keys(loc).forEach(function (k) {
      if (all || pending[k]) {
        var e = loc[k] || {};
        batch[k] = { v: e.v == null ? null : e.v, t: e.t || Date.now() };
        any = true;
      }
    });
    pending = {};
    if (!any) return;
    var payload = { data: batch, updatedAt: Date.now(), by: st.uid };
    api.setDoc(api.ref(st.code), payload, { merge: true }).catch(function (err) {
      st.msg = 'الرفع اتأجل: ' + (err && err.code ? err.code : 'خطأ'); emit();
    });
  }
  function pushNewer(remote) {
    if (!api || !st.code || !st.uid) return;
    var loc = local(), batch = {}, any = false;
    Object.keys(loc).forEach(function (k) {
      var e = loc[k] || {}, r = remote && remote[k];
      if (!r || (e.t || 0) > (r.t || 0)) { batch[k] = { v: e.v == null ? null : e.v, t: e.t || Date.now() }; any = true; }
    });
    if (!any) return;
    api.setDoc(api.ref(st.code), { data: batch, updatedAt: Date.now(), by: st.uid }, { merge: true }).catch(function (err) {
      st.msg = 'الرفع اتأجل: ' + (err && err.code ? err.code : 'خطأ'); emit();
    });
  }
  function queue(key) {
    pending[key] = true;
    clearTimeout(timer);
    timer = setTimeout(function () { pushLocal(false); }, 800);
  }

  function create() {
    if (st.busy) return Promise.reject(new Error('busy'));
    setBusy(true); emit();
    return withFreshSession(function () { return boot(); }).then(function () {
      var code = newKey();
      return api.setDoc(api.ref(code), { owner: st.uid, members: [st.uid], data: {}, createdAt: Date.now(), v: 1 })
        .then(function () {
          setHome(code);
          attach(code);
          setBusy(false);
          st.state = 'on'; st.msg = 'الكود اتكريت'; emit();
          pushLocal(true);
          return code;
        });
    }).catch(function (err) {
      setBusy(false); st.state = 'error';
      st.msg = 'مش قادر أكريت كود: ' + codeOf(err);
      st.diag = 'create:' + codeOf(err);
      emit(); throw err;
    });
  }

  /* ربط جهاز جديد: كود قصير، 10 دقايق، مرة واحدة. بيرجع مفتاح الخزنة وبيتحفظ على الجهاز. */
  function join(code) {
    var c = cleanCode(code);
    if (c.length === CODE_LEN) return Promise.reject(new Error('الكود القديم (10 خانات) مابقاش بيشتغل. اطلع «كود ربط لجهاز جديد» (8 خانات) من الجهاز اللي عليه الخزنة.'));
    if (c.length !== LINK_LEN) return Promise.reject(new Error('كود الربط لازم ' + LINK_LEN + ' خانات'));
    if (st.busy) return Promise.reject(new Error('busy'));
    setBusy(true); emit();
    var vid = null;
    return withFreshSession(function () { return boot(); }).then(function () {
      return api.getDoc(api.linkRef(c));
    }).then(function (snap) {
      if (!snap.exists()) throw new Error('الكود غلط أو خلص أو اتستخدم');
      var d = snap.data() || {};
      vid = d.vault;
      if (!validKey(vid)) throw new Error('الكود غلط');
      if (d.usedBy) throw new Error('الكود اتستخدم قبل كده — اطلع كود ربط جديد');
      var exp = (d.expiresAt && d.expiresAt.toMillis) ? d.expiresAt.toMillis() : 0;
      if (exp && exp < Date.now()) throw new Error('الكود خلص — صلاحيته 10 دقايق، اطلع كود جديد');
      /* نضيف نفسنا للخزنة بنفس الكود، وبعدين نحرق الكود */
      return api.updateDoc(api.ref(vid), { members: api.arrayUnion(st.uid), joinCode: c });
    }).then(function () {
      return api.updateDoc(api.linkRef(c), { usedBy: st.uid, usedAt: Date.now() }).catch(function () {});
    }).then(function () {
      setHome(vid);
      attach(vid);
      setBusy(false);
      st.state = 'on'; st.msg = 'اتوصل'; st.diag = ''; emit();
      pushLocal(true);
      return true;
    }).catch(function (err) {
      setBusy(false); st.state = 'error';
      st.msg = 'الربط فشل: ' + codeOf(err);
      st.diag = 'join:' + codeOf(err);
      emit(); throw err;
    });
  }

  /* المالك بس: يطلع كود ربط جديد لجهاز تاني. بيرجع { code, expiresAt } */
  function pairCode() {
    if (!st.code) return Promise.reject(new Error('مفيش خزنة'));
    if (st.busy) return Promise.reject(new Error('busy'));
    setBusy(true); emit();
    return boot().then(function () {
      var code = newLinkCode();
      var exp = Date.now() + LINK_TTL;
      return api.setDoc(api.linkRef(code), {
        vault: st.code, owner: st.uid, createdAt: api.Timestamp.now(),
        expiresAt: api.Timestamp.fromMillis(exp), usedBy: null
      }).then(function () { setBusy(false); emit(); return { code: code, expiresAt: exp }; });
    }).catch(function (err) {
      setBusy(false); st.state = 'error';
      st.msg = 'مش قادر أعمل كود ربط: ' + codeOf(err);
      st.diag = 'pair:' + codeOf(err);
      emit(); throw err;
    });
  }

  /* مفتاح جديد: بينقل البيانات لخزنة جديدة وبيمسح القديمة، فأي جهاز قديم بيفقد الوصول */
  function rotate() {
    var old = home();
    if (st.busy) return Promise.reject(new Error('busy'));
    setBusy(true); emit();
    return boot().then(function () {
      var code = newKey();
      var data = local();
      return api.setDoc(api.ref(code), { owner: st.uid, members: [st.uid], data: data, createdAt: Date.now(), v: 1 })
        .then(function () {
          if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
          setHome(code);
          attach(code);
          /* الخزنة القديمة: نشيل الأعضاء الأول (لو الحذف اترفض) وبعدين نمسحها */
          if (!old) return null;
          return api.updateDoc(api.ref(old), { members: [st.uid] }).catch(function () {})
            .then(function () { return api.deleteDoc(api.ref(old)); }).catch(function () {});
        })
        .then(function () {
          setBusy(false); st.state = 'on'; st.msg = 'مفتاح جديد'; emit();
          return code;
        });
    }).catch(function (err) {
      setBusy(false); st.state = 'error';
      st.msg = 'مش قادر أعمل كود جديد: ' + codeOf(err);
      st.diag = 'rotate:' + codeOf(err);
      emit(); throw err;
    });
  }

  function detach() {
    if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
    setHome(null);
    st.code = null; st.state = 'off'; st.msg = 'مش متوصل'; emit();
  }

  /* جلسة مجهولة جديدة: بنستخدمها بس في العمليات اللي بتعمل خزنة أو بتنضم ليها،
     لأن الهوية بتتغير ومينفعش نعملها لجهاز عنده عضوية قائمة */
  function freshSession() {
    return boot().then(function () {
      return api.auth.signOut().catch(function () {});
    }).then(function () {
      return api.signInAnon(api.auth);
    }).then(function (cred) { st.uid = cred.user.uid; return st.uid; });
  }
  function withFreshSession(fn) {
    return fn().catch(function (err) {
      if (!err || err.code !== 'permission-denied') throw err;
      return freshSession().then(fn);
    });
  }

  function reconnect() {
    var saved = home();
    if (!validKey(saved)) { st.code = null; st.state = 'off'; st.msg = 'مفيش خزنة على الجهاز'; st.diag = ''; emit(); return Promise.resolve(false); }
    st.code = saved; st.state = 'connecting'; st.msg = 'بيتصل...'; st.diag = ''; emit();
    return boot().then(function () { attach(saved, true); return true; })
      .catch(function (err) {
        st.state = 'error'; st.msg = 'مش قادر أوصل: ' + codeOf(err); st.diag = 'boot:' + codeOf(err); emit();
        throw err;
      });
  }

  window.MHCloud = {
    status: status, create: create, join: join, pairCode: pairCode, rotate: rotate, detach: detach, reconnect: reconnect,
    /* مفتاح الخزنة ما بيتعرضش ولا بيتنسخ: بيتخزن على الجهاز بس */
    hasVault: function () { return !!(st.code || home()); }
  };

  window.addEventListener('mh:local', function (e) {
    if (e && e.detail && e.detail.key) queue(e.detail.key);
  });

  /* لو فيه كود محفوظ، نوصل تلقائي — بس بسقف وقت، مش للأبد */
  var saved = home();
  if (validKey(saved)) {
    reconnect().catch(function () {});
  } else {
    if (saved) setHome(null);
    emit();
  }
})();
