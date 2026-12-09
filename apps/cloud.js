/* cloud.js — مزامنة اختيارية بين الأجهزة عبر كود ربط.
   بيقرأ ويكتب مفاتيح sync.js المسموحة بس. بيانات المرضى مش بتوصل هنا خالص. */
(function () {
  'use strict';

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
  var CODE_LEN = 10;
  var ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; /* من غير 0/O و1/I */

  var st = { state: 'off', code: null, uid: null, msg: 'مش متوصل', busy: false };
  var api = null;                 /* { db, doc, getDoc, setDoc, updateDoc, arrayUnion, onSnapshot } */
  var unsub = null;
  var pending = {};               /* مفاتيح محلية مستنية ترفع */
  var timer = null;

  function emit() {
    try { window.dispatchEvent(new CustomEvent('mh:cloud', { detail: status() })); } catch (e) {}
  }
  function status() {
    return { state: st.state, code: st.code, uid: st.uid, msg: st.msg, busy: st.busy };
  }
  function home() {
    try { return localStorage.getItem(HOME) || null; } catch (e) { return null; }
  }
  function setHome(c) {
    try { if (c) localStorage.setItem(HOME, c); else localStorage.removeItem(HOME); } catch (e) {}
  }
  function newCode() {
    var out = '';
    var buf = new Uint8Array(CODE_LEN);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(buf);
    else for (var i = 0; i < CODE_LEN; i++) buf[i] = Math.floor(Math.random() * 256);
    for (var j = 0; j < CODE_LEN; j++) out += ALPHABET[buf[j] % ALPHABET.length];
    return out;
  }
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

  function boot() {
    if (api) return Promise.resolve(api);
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

  function attach(code) {
    if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
    st.code = code;
    var ref = api.ref(code);
    unsub = api.onSnapshot(ref, function (snap) {
      if (!snap.exists()) { st.state = 'off'; st.msg = 'الكود مش موجود'; emit(); return; }
      var d = snap.data() || {};
      var data = d.data || {};
      var n = 0;
      Object.keys(data).forEach(function (k) {
        var e = data[k] || {};
        if (apply(k, e.v == null ? null : e.v, e.t)) n++;
      });
      st.state = 'on'; st.msg = n ? 'اتزامن ' + n + ' مفتاح' : 'متزامن'; emit();
      /* لو اللقطة جاية من كتابتنا إحنا، مانرفعش تاني (كان بيعمل لوب كتابة مالوش آخر) */
      if (snap.metadata && snap.metadata.hasPendingWrites) return;
      pushNewer(data);   /* بس المفاتيح اللي على الجهاز ده أحدث من السحابة */
    }, function (err) {
      st.state = 'error';
      st.msg = 'مش قادر أوصل: ' + (err && err.code ? err.code : 'خطأ');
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
    st.busy = true; emit();
    return boot().then(function () {
      var code = newCode();
      return api.setDoc(api.ref(code), { members: [st.uid], data: {}, createdAt: Date.now(), v: 1 })
        .then(function () {
          setHome(code);
          attach(code);
          st.busy = false;
          st.state = 'on'; st.msg = 'الكود اتكريت'; emit();
          pushLocal(true);
          return code;
        });
    }).catch(function (err) {
      st.busy = false; st.state = 'error';
      st.msg = 'مش قادر أكريت كود: ' + (err && err.code ? err.code : err.message || 'خطأ');
      emit(); throw err;
    });
  }

  function join(code) {
    var c = cleanCode(code);
    if (c.length !== CODE_LEN) return Promise.reject(new Error('الكود لازم ' + CODE_LEN + ' خانات'));
    if (st.busy) return Promise.reject(new Error('busy'));
    st.busy = true; emit();
    return boot().then(function () {
      return api.getDoc(api.ref(c)).then(function (snap) {
        if (!snap.exists()) throw new Error('الكود مش موجود');
        var d = snap.data() || {};
        var mem = d.members || [];
        if (mem.indexOf(st.uid) < 0) {
          return api.updateDoc(api.ref(c), { members: api.arrayUnion(st.uid) });
        }
      }).then(function () {
        setHome(c);
        attach(c);
        st.busy = false;
        st.state = 'on'; st.msg = 'اتوصل بالكود'; emit();
        pushLocal(true);
        return c;
      });
    }).catch(function (err) {
      st.busy = false; st.state = 'error';
      st.msg = 'الربط فشل: ' + (err && err.code ? err.code : err.message || 'خطأ');
      emit(); throw err;
    });
  }

  /* كود جديد: بيقفل القديم على باقي الأجهزة ويكريت خزنة جديدة */
  function rotate() {
    var old = home();
    if (st.busy) return Promise.reject(new Error('busy'));
    st.busy = true; emit();
    return boot().then(function () {
      var pre = old ? api.updateDoc(api.ref(old), { members: [st.uid] }).catch(function () {}) : Promise.resolve();
      return pre.then(function () {
        var code = newCode();
        var data = local();
        return api.setDoc(api.ref(code), { members: [st.uid], data: data, createdAt: Date.now(), v: 1 })
          .then(function () {
            if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
            setHome(code);
            attach(code);
            st.busy = false; st.state = 'on'; st.msg = 'كود جديد'; emit();
            return code;
          });
      });
    }).catch(function (err) {
      st.busy = false; st.state = 'error';
      st.msg = 'مش قادر أعمل كود جديد: ' + (err && err.code ? err.code : err.message || 'خطأ');
      emit(); throw err;
    });
  }

  function detach() {
    if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
    setHome(null);
    st.code = null; st.state = 'off'; st.msg = 'مش متوصل'; emit();
  }

  window.MHCloud = {
    status: status, create: create, join: join, rotate: rotate, detach: detach,
    code: function () { return st.code || home(); }
  };

  window.addEventListener('mh:local', function (e) {
    if (e && e.detail && e.detail.key) queue(e.detail.key);
  });

  /* لو فيه كود محفوظ، نوصل تلقائي */
  var saved = home();
  if (saved && saved.length === CODE_LEN) {
    st.code = saved; st.state = 'connecting'; st.msg = 'بيتصل...'; emit();
    boot().then(function () { attach(saved); }).catch(function (err) {
      st.state = 'error'; st.msg = 'مش قادر أوصل: ' + (err && err.code ? err.code : err.message || 'خطأ'); emit();
    });
  } else {
    emit();
  }
})();
