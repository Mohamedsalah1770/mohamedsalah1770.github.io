
(function () {
  "use strict";
  var KEY = "dx_v3_lesson3";
  var DX = {"titleAr": "أداة التشخيص — أي اضطراب بيحرّكه المحرك المشترك؟", "titleEn": "Transdiagnostic criteria + GAD-7", "disorders": [{"id": "gad", "ar": "اضطراب القلق العام", "en": "Generalized Anxiety Disorder", "code": "F41.1", "criteria": [{"letter": "A", "ar": "قلق وتوتر مفرط (توقّعات متشائمة) في أغلب الأيام لمدة ٦ أشهر على الأقل، حول عدد من الأنشطة والأحداث (شغل، دراسة، صحة، فلوس، علاقات).", "scid": {"source": "SCID-5-CV", "ref": "F41.1", "questions": ["هل انت قلقان زيادة عن اللزوم من حاجات كتير في حياتك أغلب الأيام؟", "بقالك قد إيه على الحالة دي؟"]}, "sources": ["DSM-5-TR F41.1", "SCID-5-CV F41.1"]}, {"letter": "B", "ar": "صعوبة في التحكم في القلق نفسه — المريض بيحس إنه مش قادر يوقّفه ولا يوجّهه.", "sources": ["DSM-5-TR F41.1"]}, {"letter": "C", "ar": "القلق مصحوب بـ ٣ أعراض أو أكثر من الستة دول خلال الـ٦ أشهر (واحد منهم على الأقل من أول اتنين):", "min": 3, "items": [{"n": 1, "ar": "تململ أو إحساس بالشد العصبي", "en": "Restlessness"}, {"n": 2, "ar": "سهولة التعب", "en": "Fatigability"}, {"n": 3, "ar": "صعوبة التركيز أو الذهن بيطير", "en": "Difficulty concentrating"}, {"n": 4, "ar": "سرعة الانفعال", "en": "Irritability"}, {"n": 5, "ar": "توتر عضلي", "en": "Muscle tension"}, {"n": 6, "ar": "اضطراب النوم (دخول، استمرار، أو نوم غير مرتاح)", "en": "Sleep disturbance"}], "sources": ["DSM-5-TR F41.1"]}, {"letter": "D", "ar": "القلق والتوتر بيعملوا ضيق واضح أو خلل في الشغل أو الحياة الاجتماعية أو أي مجال مهم.", "sources": ["DSM-5-TR F41.1"]}, {"letter": "E", "ar": "مش راجع لمادة أو حالة طبية تانية (فرط نشاط الغدة، كافيين، منشطات).", "sources": ["DSM-5-TR F41.1"]}, {"letter": "F", "ar": "مش مفسَّر بشكل أفضل باضطراب نفسي آخر (هلع، رهاب اجتماعي، وسواس قهري، ما بعد صدمة).", "sources": ["DSM-5-TR F41.1"]}], "duration": {"days": 180, "label": "٦ أشهر", "text": "المعيار A بيطلب إن القلق يكون موجود في أغلب الأيام لمدة ٦ أشهر على الأقل.", "sources": ["DSM-5-TR F41.1"]}}, {"id": "pd", "ar": "اضطراب الهلع", "en": "Panic Disorder", "code": "F41.0", "criteria": [{"letter": "A", "ar": "نوبات هلع متكررة وغير متوقعة. النوبة = ارتفاع مفاجئ للخوف أو الضيق الشديد بيوصل قمته في دقائق، ومعاه ٤ أعراض أو أكثر من الـ١٣ دول:", "min": 4, "items": [{"n": 1, "ar": "خفقان أو تسارع ضربات القلب", "en": "Palpitations"}, {"n": 2, "ar": "تعرّق", "en": "Sweating"}, {"n": 3, "ar": "رجفة أو ارتعاش", "en": "Trembling"}, {"n": 4, "ar": "ضيق نفس أو إحساس بالاختناق", "en": "Shortness of breath"}, {"n": 5, "ar": "إحساس بالغصّة في الزور", "en": "Choking"}, {"n": 6, "ar": "ألم أو ضيق في الصدر", "en": "Chest pain"}, {"n": 7, "ar": "غثيان أو ضيق في البطن", "en": "Nausea"}, {"n": 8, "ar": "دوار أو عدم ثبات أو إحساس بإغماء وشيك", "en": "Dizziness"}, {"n": 9, "ar": "قشعريرة أو هبّات حرارة", "en": "Chills or heat"}, {"n": 10, "ar": "تنميل أو خدر", "en": "Paresthesias"}, {"n": 11, "ar": "إحساس بعدم الواقعية أو الانفصال عن الذات", "en": "Derealization / Depersonalization"}, {"n": 12, "ar": "خوف من فقدان السيطرة أو الجنون", "en": "Fear of losing control"}, {"n": 13, "ar": "خوف من الموت", "en": "Fear of dying"}], "scid": {"source": "SCID-5-CV", "ref": "F41.0", "questions": ["جالك مرة إحساس مفاجئ بالخوف الشديد مع ضربات قلب سريعة أو ضيق نفس؟", "الإحساس ده وصل قمته في دقائق؟"]}, "sources": ["DSM-5-TR F41.0", "SCID-5-CV F41.0"]}, {"letter": "B", "ar": "بعد نوبة واحدة على الأقل: شهر أو أكثر من قلق مستمر من تكرار النوبات أو من عواقبها (الموت، الجنون، فقدان السيطرة)، أو تغيّر سلوكي غير متكيف بسبب النوبات (تجنّب، أعذار، مراقبة الجسم).", "sources": ["DSM-5-TR F41.0"]}, {"letter": "C", "ar": "مش راجع لمادة أو حالة طبية تانية (فرط نشاط الغدة، اضطراب نظم القلب، نقص السكر).", "sources": ["DSM-5-TR F41.0"]}, {"letter": "D", "ar": "مش مفسَّر بشكل أفضل باضطراب نفسي آخر (رهاب اجتماعي، مخاوف محددة، وسواس قهري، ما بعد صدمة).", "sources": ["DSM-5-TR F41.0"]}], "duration": {"days": 30, "label": "شهر", "text": "المعيار B بيطلب شهر أو أكثر من القلق المستمر أو التغيّر السلوكي بعد النوبة الأولى.", "sources": ["DSM-5-TR F41.0"]}}, {"id": "sad", "ar": "الرهاب الاجتماعي", "en": "Social Anxiety Disorder", "code": "F40.10", "criteria": [{"letter": "A", "ar": "خوف أو قلق واضح من موقف أو مواقف اجتماعية بيتعرّض فيها المريض للفحص من الآخرين (محادثة، الأكل أو الشرب أمام الناس، التحدث أمام جمع، التعامل مع الغرباء).", "scid": {"source": "SCID-5-CV", "ref": "F40.10", "questions": ["بتخاف من مواقف اجتماعية معينة؟ إيه اللي بتخاف يحصل فيها؟"]}, "sources": ["DSM-5-TR F40.10", "SCID-5-CV F40.10"]}, {"letter": "B", "ar": "المريض بيخاف إنه يظهر بشكل يبيّن قلقه (إحراج، إهانة) أو إنه يتصرف بطريقة محرجة أو مرفوضة.", "sources": ["DSM-5-TR F40.10"]}, {"letter": "C", "ar": "المواقف الاجتماعية بتثير الخوف أو القلق بشكل شبه دائم تقريباً.", "sources": ["DSM-5-TR F40.10"]}, {"letter": "D", "ar": "المواقف بتُتجنَّب أو بتُتحمَّل بقلق شديد.", "sources": ["DSM-5-TR F40.10"]}, {"letter": "E", "ar": "الخوف مفرط أو غير متناسب مع التهديد الفعلي ومع السياق الثقافي.", "sources": ["DSM-5-TR F40.10"]}, {"letter": "F", "ar": "الخوف مستمر لمدة ٦ أشهر أو أكثر.", "sources": ["DSM-5-TR F40.10"]}, {"letter": "G", "ar": "فيه ضيق واضح أو خلل إكلينيكي في الشغل أو الحياة الاجتماعية.", "sources": ["DSM-5-TR F40.10"]}, {"letter": "H", "ar": "مش راجع لمادة أو حالة طبية تانية.", "sources": ["DSM-5-TR F40.10"]}, {"letter": "I", "ar": "مش مفسَّر بشكل أفضل باضطراب نفسي آخر (هلع، قلق عام، وسواس قهري).", "sources": ["DSM-5-TR F40.10"]}, {"letter": "J", "ar": "لو فيه مرض عضوي تاني (زي باركنسون، سمنة، تشوّه من حرق أو إصابة)، الخوف أو القلق أو التجنب ليه علاقة واضحة بيه أو مبالغ فيه.", "sources": ["DSM-5-TR F40.10, p. 230"]}], "duration": {"days": 180, "label": "٦ أشهر", "text": "المعيار F بيطلب إن الخوف مستمر ٦ أشهر أو أكثر.", "sources": ["DSM-5-TR F40.10"]}}, {"id": "sp", "ar": "المخاوف المحددة", "en": "Specific Phobia", "code": "F40.2", "criteria": [{"letter": "A", "ar": "خوف أو قلق واضح من شيء أو موقف محدد (طيران، مرتفعات، حيوانات، حقن أو دم، أماكن مغلقة).", "scid": {"source": "SCID-5-CV", "ref": "F40.2", "questions": ["فيه حاجة معينة بتخاف منها خوف زيادة عن اللزوم؟"]}, "sources": ["DSM-5-TR F40.2", "SCID-5-CV F40.2"]}, {"letter": "B", "ar": "المثير بيولّد الخوف أو القلق فوراً تقريباً، أو بيُتوقَّع قبل المواجهة.", "sources": ["DSM-5-TR F40.2"]}, {"letter": "C", "ar": "المثير بيتُجنَّب فعلياً، أو بيتُتحمَّل بقلق شديد.", "sources": ["DSM-5-TR F40.2"]}, {"letter": "D", "ar": "الخوف مفرط أو غير متناسب مع الخطر الفعلي ومع السياق الثقافي.", "sources": ["DSM-5-TR F40.2"]}, {"letter": "E", "ar": "الخوف مستمر لمدة ٦ أشهر أو أكثر.", "sources": ["DSM-5-TR F40.2"]}, {"letter": "F", "ar": "فيه ضيق واضح أو خلل إكلينيكي في الشغل أو الحياة الاجتماعية.", "sources": ["DSM-5-TR F40.2"]}, {"letter": "G", "ar": "مش مفسَّر بشكل أفضل باضطراب نفسي آخر (رهاب اجتماعي، هلع، وسواس قهري).", "sources": ["DSM-5-TR F40.2"]}], "duration": {"days": 180, "label": "٦ أشهر", "text": "المعيار E بيطلب إن الخوف مستمر ٦ أشهر أو أكثر.", "sources": ["DSM-5-TR F40.2"]}}], "groups": [{"id": "organic", "ar": "أسباب عضوية وطبية", "en": "Organic mimics"}, {"id": "sub", "ar": "مواد وأدوية", "en": "Substance / medication"}, {"id": "psych", "ar": "اضطرابات نفسية قريبة", "en": "Psychiatric look-alikes"}], "diffs": [{"id": "gad", "grp": "psych", "ar": "اضطراب القلق العام", "en": "Generalized Anxiety Disorder", "feats": [["قلق مستمر أغلب الأيام مش نوبي", "Persistent worry"], ["٦ أشهر أو أكثر", "6+ months"]]}, {"id": "pd", "grp": "psych", "ar": "اضطراب الهلع", "en": "Panic Disorder", "feats": [["نوبات مفاجئة غير متوقعة", "Uncued attacks"], ["شهر من الخوف من التكرار", "Fear of recurrence"]]}, {"id": "sad", "grp": "psych", "ar": "الرهاب الاجتماعي", "en": "Social Anxiety Disorder", "feats": [["القلق مرتبط بالفحص الاجتماعي بس", "Performance-linked"], ["بيزيد مع وجود ناس", "Worse with audience"]]}, {"id": "sp", "grp": "psych", "ar": "مخاوف محددة", "en": "Specific Phobia", "feats": [["مثير واحد محدد", "Single cue"], ["القلق بيظهر بس قدام المثير", "Cue-bound only"]]}, {"id": "mdd", "grp": "psych", "ar": "الاكتئاب", "en": "Major Depression", "feats": [["مزاج منخفض وفقد اهتمام ٢ أسبوع أو أكثر", "Anhedonia 2+ weeks"], ["أعراض نباتية (نوم، شهية، طاقة)", "Vegetative signs"]]}, {"id": "ptsd", "grp": "psych", "ar": "اضطراب ما بعد الصدمة", "en": "PTSD", "feats": [["صدمة واضحة سابقة", "Index trauma"], ["إعادة معايشة أو كوابيس", "Re-experiencing"]]}], "flags": [{"id": "suicide", "ar": "أفكار انتحارية أو إيذاء نفس", "act": "تقييم خطر فوري وخطة سلامة قبل أي حاجة تانية"}, {"id": "substance", "ar": "اعتماد على كحول أو بنزوديازيبينات", "act": "خطة سحب منظمة قبل العلاج الدوائي للقلق"}, {"id": "medical", "ar": "علامات عضوية غير مفسَّرة", "act": "فحوص عضوية موجّهة قبل تثبيت التشخيص النفسي"}], "scale": {"name": "GAD-7", "en": "Generalized Anxiety Disorder 7-item", "items": [{"n": 1, "ar": "الإحساس بالتوتر أو القلق أو التململ", "en": "Feeling nervous"}, {"n": 2, "ar": "عدم القدرة على إيقاف القلق أو التحكم فيه", "en": "Uncontrollable worry"}, {"n": 3, "ar": "القلق الزائد من أشياء مختلفة", "en": "Worrying too much"}, {"n": 4, "ar": "صعوبة في الاسترخاء", "en": "Trouble relaxing"}, {"n": 5, "ar": "التململ لدرجة صعوبة الجلوس ساكن", "en": "Restlessness"}, {"n": 6, "ar": "سهولة الانفعال أو سرعة الغضب", "en": "Irritability"}, {"n": 7, "ar": "الإحساس بالخوف كأن حاجة وحشة هتحصل", "en": "Feeling afraid"}], "opts": [{"v": 0, "ar": "مطلقاً"}, {"v": 1, "ar": "أيام قليلة"}, {"v": 2, "ar": "أكتر من نص الأيام"}, {"v": 3, "ar": "شبه يومي"}], "max": 21, "bands": [{"id": "min", "min": 0, "max": 4, "ar": "قلق بسيط أو طبيعي", "en": "Minimal"}, {"id": "mild", "min": 5, "max": 9, "ar": "قلق خفيف", "en": "Mild"}, {"id": "mod", "min": 10, "max": 14, "ar": "قلق متوسط", "en": "Moderate"}, {"id": "sev", "min": 15, "max": 21, "ar": "قلق شديد", "en": "Severe"}], "advice": {"min": "متابعة وتثقيف، ومش محتاج تدخل دوائي من الرقم ده لوحده.", "mild": "قياس تاني بعد أسبوعين، وCBT منخفض الكثافة هو الخيار الأول.", "mod": "CBT أو دواء حسب الوظيفة والتفضيل، ومتابعة بالرقم كل أسبوعين.", "sev": "تدخل نشط فوراً (دواء + CBT)، ومتابعة أسبوعية."}, "note": "الحدود المقطعية: ٥ و١٠ و١٥ (Kroenke et al., Ann Intern Med 2007).", "mcid": 4, "sources": ["Kroenke RL et al., Ann Intern Med 2007;146:317-25 (GAD-7 bands 5/10/15)"]}, "critSources": ["DSM-5-TR", "SCID-5-CV"], "diffSources": ["DSM-5-TR", "NICE CG113"], "resultSources": ["Kroenke RL et al., Ann Intern Med 2007;146:317-25 (GAD-7 bands 5/10/15)", "DSM-5-TR"], "disclaim": "أداة تعليمية بتطبّق معايير DSM-5-TR على إجاباتك — مش تشخيص، والقرار الإكلينيكي للمريض بيتاخد في مقابلة كاملة.", "next": {"flag": "في علامة خطر واحدة على الأقل: أوقف المسار التشخيصي واتعامل معها الأول.", "crit": "كمّل المعايير الناقصة قبل أي قرار تشخيصي أو دوائي.", "pend": "رجّع خطوة الفروق وحلّ الاضطرابات الناقصة — التشخيص مش مثبت وهي ناقصة.", "ins": "ناقش معيار الاستبعاد مع المريض: فيه تفسير بديل لسه مطروح.", "ok": "المعايير متحققة والفروق محلولة: ثبّت التشخيص وسجّل خط الأساس للشدة."}};
  var ARI = "٠١٢٣٤٥٦٧٨٩";
  function ari(n) { return String(n == null ? "" : n).replace(/[0-9]/g, function (d) { return ARI[+d]; }); }
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function iso(t) {
    t = String(t == null ? "" : t);
    var re = /([0-9]+(?:[.,][0-9]+)?|[A-Za-z][A-Za-z0-9\-_\/\.]*)/g, out = "", last = 0, m;
    while ((m = re.exec(t))) {
      out += esc(t.slice(last, m.index)) + '<bdi dir="ltr">' + esc(m[0]) + "</bdi>";
      last = m.index + m[0].length;
    }
    return out + esc(t.slice(last));
  }
  function isoAr(t) { return iso(ari(t)); }
  function num(n) { return '<bdi dir="ltr">' + ari(n) + "</bdi>"; }
  function en(t) { return '<span class="en-term">' + esc(t) + "</span>"; }

  var DS = DX.disorders, GRPS = DX.groups, DIFFS = DX.diffs, FLAGS = DX.flags, SC = DX.scale;
  var S = { d: (DS.length === 1 ? DS[0].id : null), step: 0, c: {}, dur: {}, df: {}, sc: {}, fl: {}, base: {} };

  function load() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || "null");
      if (r && r.v === 3) {
        S.d = r.d || (DS.length === 1 ? DS[0].id : null);
        S.step = r.step || 0; S.c = r.c || {}; S.dur = r.dur || {};
        S.df = r.df || {}; S.sc = r.sc || {}; S.fl = r.fl || {}; S.base = r.base || {};
      }
    } catch (e) {}
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ v: 3, d: S.d, step: S.step, c: S.c, dur: S.dur, df: S.df, sc: S.sc, fl: S.fl, base: S.base })); } catch (e) {}
  }
  function dis() { for (var i = 0; i < DS.length; i++) { if (DS[i].id === S.d) return DS[i]; } return null; }
  function csOf(x, l) {
    if (!S.c[x.id]) S.c[x.id] = {};
    if (!S.c[x.id][l]) S.c[x.id][l] = { yn: null, items: {} };
    var c = S.c[x.id][l];
    if (!c.items) c.items = {};
    if (typeof c.yn !== "boolean") c.yn = null;
    return c;
  }
  function durOf(x) {
    if (!S.dur[x.id]) S.dur[x.id] = { n: null, u: "m" };
    return S.dur[x.id];
  }
  function days(x) {
    var d = durOf(x);
    if (d.n == null || d.n === "") return null;
    var n = +d.n;
    if (isNaN(n)) return null;
    return d.u === "d" ? n : d.u === "m" ? n * 30 : n * 7;
  }
  function steps() {
    var out = [];
    if (DS.length > 1) out.push({ k: "pick" });
    var x = dis();
    if (x) {
      (x.criteria || []).forEach(function (c) { out.push({ k: "c", c: c }); });
      if (x.duration && x.duration.days) out.push({ k: "d" });
    }
    out.push({ k: "diff" });
    out.push({ k: "sc" });
    out.push({ k: "r" });
    return out;
  }
  function critEval() {
    var x = dis(); if (!x) return { unmet: [], met: [], total: 0, durOk: true, durWhy: "" };
    var unmet = [], met = [], total = 0;
    (x.criteria || []).forEach(function (c) {
      total++;
      var cs = csOf(x, c.letter), items = c.items || [];
      if (items.length) {
        var on = items.filter(function (it) { return cs.items[it.n] === true; }).length;
        var need = c.min || items.length;
        if (on < need) unmet.push({ letter: c.letter, why: num(on) + " من " + num(items.length) + " — لازم " + num(need) });
        else met.push(c.letter);
      } else if (cs.yn !== true) {
        unmet.push({ letter: c.letter, why: cs.yn === false ? "الإجابة: غير متحقق" : "لسه ما اتحلّش" });
      } else { met.push(c.letter); }
    });
    var durOk = true, durWhy = "";
    if (x.duration && x.duration.days) {
      var d = days(x);
      if (d == null) { durOk = false; durWhy = "المدة مش مسجلة"; }
      else if (d < x.duration.days) { durOk = false; durWhy = num(d) + " يوم، والمطلوب " + isoAr(x.duration.label); }
    }
    return { unmet: unmet, met: met, total: total, durOk: durOk, durWhy: durWhy };
  }
  function diffEval() {
    return DIFFS.map(function (x) {
      var yes = 0, unk = 0, st = S.df[x.id] || {};
      x.feats.forEach(function (f, i) { if (st[i] === 1) yes++; else if (st[i] !== 0) unk++; });
      return { d: x, yes: yes, unk: unk, st: yes > 0 ? "in" : (unk === 0 ? "out" : "pend") };
    });
  }
  function scEval() {
    var total = 0, answered = 0;
    SC.items.forEach(function (it) { var v = S.sc[it.n]; if (typeof v === "number") { total += v; answered++; } });
    var band = null;
    if (answered === SC.items.length) { for (var i = 0; i < SC.bands.length; i++) { if (total <= SC.bands[i].max) { band = SC.bands[i]; break; } } }
    var sub = null;
    if (SC.subscale) {
      var ok = true, sum = 0;
      SC.subscale.items.forEach(function (n) { if (typeof S.sc[n] === "number") sum += S.sc[n]; else ok = false; });
      if (ok) sub = sum;
    }
    return { total: total, answered: answered, band: band, sub: sub };
  }
  function flagsOn() { return FLAGS.filter(function (f) { return S.fl[f.id] === true; }); }
  function stLabel(s) { return s === "in" ? "تفسير مطروح" : s === "out" ? "مستبعد" : "ناقص"; }
  function stepLabel(st) {
    if (!st) return "";
    if (st.k === "pick") return "الاضطراب";
    if (st.k === "c") return "معيار " + iso(st.c.letter);
    if (st.k === "d") return "المدة " + en("Duration");
    if (st.k === "diff") return "الفروق " + en("Differentials");
    if (st.k === "sc") return "الشدة " + en(SC.name);
    return "النتيجة " + en("Result");
  }
  function srcHTML(list) {
    return '<div class="dx-src">' + (list || []).map(function (s) { return '<span><bdi dir="ltr">' + esc(s) + "</bdi></span>"; }).join("") + "</div>";
  }

  function topHTML(sts) {
    var done = S.step >= sts.length;
    var pct = Math.round((Math.min(S.step, sts.length) / sts.length) * 100);
    var x = dis();
    var lab = done ? "النتيجة" : "خطوة " + num(S.step + 1) + " من " + num(sts.length);
    return '<div class="card dx-top"><div class="dx-head"><div class="dx-headtxt">'
      + '<div class="dx-title">أداة التشخيص — ' + (x ? isoAr(x.ar) + " " + en(x.en) : isoAr(DX.titleAr) + " " + en(DX.titleEn)) + "</div>"
      + '<span class="dx-sub">' + lab + " · " + (done ? "الخلاصة" : stepLabel(sts[S.step])) + "</span></div>"
      + '<button type="button" class="dx-mini" data-act="reset">واضح</button></div>'
      + '<div class="dx-prog"><span style="width:' + pct + '%"></span></div></div>';
  }

  function pickHTML() {
    var cards = DS.map(function (x) {
      return '<button type="button" class="dx-pick" data-act="pick" data-id="' + esc(x.id) + '">'
        + '<span class="dx-pick-ar">' + isoAr(x.ar) + "</span>"
        + '<span class="dx-pick-en"><bdi dir="ltr">' + esc(x.en) + "</bdi></span>"
        + '<span class="dx-pick-n">' + num((x.criteria || []).length) + " " + isoAr("معيار") + "</span></button>";
    }).join("");
    return '<div class="card dx-top"><div class="dx-head"><div class="dx-headtxt"><div class="dx-title">' + isoAr(DX.titleAr) + "</div>"
      + '<span class="dx-sub">' + isoAr("اختار الاضطراب اللي في الدرس، وبعدها امشي على معاييره واحد واحد.") + "</span></div></div>"
      + '<div class="dx-picks">' + cards + "</div></div>";
  }

  function critHTML(x, c) {
    var cs = csOf(x, c.letter), items = c.items || [], on = 0;
    items.forEach(function (it) { if (cs.items[it.n] === true) on++; });
    var need = c.min || items.length;
    var chip = items.length ? '<span class="dx-count' + (on >= need ? " ok" : "") + '">' + num(on) + " من " + num(items.length) + "</span>" : "";
    var rows = items.map(function (it) {
      var yes = cs.items[it.n] === true, no = cs.items[it.n] === false;
      return '<div class="dx-item' + (yes ? " on" : "") + '">'
        + '<div class="dx-item-txt"><span class="dx-num">' + iso(it.n) + "</span>" + isoAr(it.ar) + (it.en ? " " + en(it.en) : "") + "</div>"
        + '<div class="dx-item-btns">'
        + '<button type="button" class="' + (yes ? "sel" : "") + '" data-act="item" data-l="' + esc(c.letter) + '" data-n="' + esc(it.n) + '" data-v="1">متحقق</button>'
        + '<button type="button" class="' + (no ? "sel no" : "") + '" data-act="item" data-l="' + esc(c.letter) + '" data-n="' + esc(it.n) + '" data-v="0">غير متحقق</button>'
        + "</div></div>";
    }).join("");
    var yn = items.length ? "" : '<div class="dx-yn">'
      + '<button type="button" class="' + (cs.yn === true ? "sel" : "") + '" data-act="yn" data-l="' + esc(c.letter) + '" data-v="1">متحقق</button>'
      + '<button type="button" class="' + (cs.yn === false ? "sel no" : "") + '" data-act="yn" data-l="' + esc(c.letter) + '" data-v="0">غير متحقق</button></div>';
    var scid = "";
    if (c.scid && (c.scid.questions || []).length) {
      var ref = c.scid.ref ? " · " + iso(c.scid.ref) : "";
      scid = '<details class="dx-scid"><summary>' + isoAr("اللي بتقوله للمريض") + " (" + iso(c.scid.source || "SCID-5-CV") + ref + ")</summary><ul>"
        + c.scid.questions.map(function (q) { return "<li>« " + isoAr(q) + " »</li>"; }).join("") + "</ul></details>";
    }
    var enBlock = c.en ? '<details class="dx-en"><summary>' + isoAr("النص الرسمي") + " " + iso("DSM-5-TR") + (c.page ? " · " + isoAr("صفحة ") + num(c.page) : "") + '</summary><p dir="ltr">' + esc(c.en) + "</p></details>" : "";
    var hint = items.length
      ? '<span class="dx-ref">' + isoAr("لازم ") + num(need) + " " + isoAr("من ") + num(items.length) + " · " + isoAr("معيار ") + iso(c.letter) + "</span>"
      : '<span class="dx-ref">' + isoAr("معيار ") + iso(c.letter) + " · " + isoAr("الشرط ده متحقق عند المريض؟") + "</span>";
    return '<div class="card dx-step">'
      + '<div class="dx-letterline"><span class="dx-letter">' + iso(c.letter) + "</span>" + chip + hint + "</div>"
      + '<p class="dx-crit">' + isoAr(c.ar) + "</p>"
      + (items.length ? '<div class="dx-items">' + rows + "</div>" : yn)
      + enBlock + scid
      + srcHTML(c.sources || DX.critSources || ["DSM-5-TR", "SCID-5-CV"])
      + "</div>";
  }

  function durHTML(x) {
    var d = durOf(x), t = x.duration;
    return '<div class="card dx-step">'
      + '<div class="dx-letterline"><span class="dx-letter">★</span><span class="dx-count">' + isoAr("المدة ") + en("Duration") + "</span></div>"
      + '<p class="dx-crit">' + isoAr(t.text) + "</p>"
      + '<label class="dx-lbl" for="dx-dur-n">' + isoAr("الأعراض مستمرة بقالها:") + "</label>"
      + '<div class="dx-durctl">'
      + '<input class="dx-inp" id="dx-dur-n" type="number" inputmode="numeric" min="0" step="1" dir="ltr" value="' + (d.n == null ? "" : esc(d.n)) + '">'
      + '<select class="dx-sel" id="dx-dur-u">'
      + '<option value="d"' + (d.u === "d" ? " selected" : "") + ">" + isoAr("يوم") + "</option>"
      + '<option value="w"' + (d.u === "w" ? " selected" : "") + ">" + isoAr("أسبوع") + "</option>"
      + '<option value="m"' + (d.u === "m" ? " selected" : "") + ">" + isoAr("شهر") + "</option>"
      + "</select></div>"
      + '<p class="dx-note" id="dx-dur-note"></p>'
      + srcHTML(t.sources || [])
      + "</div>";
  }

  function diffHTML() {
    var ev = {};
    diffEval().forEach(function (r) { ev[r.d.id] = r; });
    var out = "";
    GRPS.forEach(function (g) {
      out += '<div class="dx-sec"><div class="dx-sec-h">' + isoAr(g.ar) + " " + en(g.en) + "</div>";
      DIFFS.filter(function (d) { return d.grp === g.id; }).forEach(function (d) {
        var r = ev[d.id], st = S.df[d.id] || {};
        out += '<div class="dx-diff"><div class="dx-diff-h"><div class="dx-diff-t">' + isoAr(d.ar) + " " + en(d.en) + "</div>"
          + '<span class="dx-st ' + r.st + '">' + isoAr(stLabel(r.st)) + "</span></div>"
          + d.feats.map(function (f, i) {
            var v = st[i];
            return '<div class="dx-feat"><div class="dx-feat-t">' + isoAr(f.ar) + " " + en(f.en) + "</div>"
              + '<div class="dx-feat-b">'
              + '<button type="button" class="' + (v === 1 ? "sel" : "") + '" data-act="df" data-id="' + esc(d.id) + '" data-i="' + i + '" data-v="1">موجود</button>'
              + '<button type="button" class="' + (v === 0 ? "sel no" : "") + '" data-act="df" data-id="' + esc(d.id) + '" data-i="' + i + '" data-v="0">مش موجود</button>'
              + "</div></div>";
          }).join("")
          + (d.note ? '<p class="dx-note">' + isoAr(d.note) + "</p>" : "")
          + "</div>";
      });
      out += "</div>";
    });
    out += '<div class="dx-sec"><div class="dx-sec-h">🚩 ' + isoAr("علامات الخطر ") + en("Red flags") + "</div>"
      + '<p class="dx-ref">' + isoAr("أي واحدة منهم بتغيّر المسار: تحويل، أو استبعاد عضوي قبل أي دواء نفسي.") + '</p><div class="dx-chips">'
      + FLAGS.map(function (f) {
        var on = S.fl[f.id] === true;
        return '<button type="button" class="' + (on ? "sel" : "") + '" data-act="fl" data-id="' + esc(f.id) + '">' + isoAr(f.ar) + "</button>";
      }).join("") + "</div></div>";
    return out + srcHTML(DX.diffSources || []);
  }

  function scHTML() {
    var g = scEval();
    var items = SC.items.map(function (it) {
      var v = S.sc[it.n];
      return '<div class="dx-g7"><div class="dx-g7-t"><span class="dx-num">' + iso(it.n) + "</span>" + isoAr(it.ar) + " " + en(it.en) + "</div>"
        + '<div class="dx-scale">' + SC.opts.map(function (o) {
          return '<button type="button" class="' + (v === o.v ? "sel" : "") + '" data-act="sc" data-n="' + it.n + '" data-v="' + o.v + '" aria-label="' + esc(o.ar) + '">'
            + num(o.v) + '<span class="dx-opt">' + isoAr(o.ar) + "</span></button>";
        }).join("") + "</div></div>";
    }).join("");
    var pct = Math.round((g.total / SC.max) * 100);
    var bandCls = g.band ? (g.band.id === "sev" || g.band.id === "high" ? "in" : (g.band.id === "mod" ? "warn" : (g.band.id === "mild" ? "pend" : "out"))) : "pend";
    var box = '<div class="card dx-scorebox"><div class="dx-scoreline"><span class="dx-score"><bdi dir="ltr">' + ari(g.total) + " / " + ari(SC.max) + "</bdi></span>"
      + '<span class="dx-st ' + bandCls + '">'
      + (g.band ? isoAr(g.band.ar) + " " + en(g.band.en) : isoAr("لسه ناقص ") + num(SC.items.length - g.answered) + " " + isoAr("بند")) + "</span></div>"
      + '<div class="dx-bar"><span style="width:' + pct + '%"></span></div>'
      + '<div class="dx-bands">' + SC.bands.map(function (b) {
        return '<span><bdi dir="ltr">' + ari(b.min) + "–" + ari(b.max) + "</bdi> " + esc(b.en) + "</span>";
      }).join("") + "</div>"
      + '<p class="dx-note">' + isoAr(SC.note) + "</p></div>";
    return box + items + srcHTML(SC.sources || []);
  }

  function resultHTML() {
    var c = critEval(), ds = diffEval(), g = scEval(), fl = flagsOn();
    var ins = ds.filter(function (r) { return r.st === "in"; });
    var outs = ds.filter(function (r) { return r.st === "out"; });
    var pend = ds.filter(function (r) { return r.st === "pend"; });
    var critOk = c.unmet.length === 0 && c.durOk;
    var headline = !critOk ? "المعايير لسه ما اتحققتش"
      : pend.length ? "المعايير متحققة، والفروق لسه ناقصة"
      : ins.length ? "المعايير متحققة، بس فيه تفسير تاني مطروح"
      : "المعايير متحققة ومفيش تفسير أفضل مسجّل";
    var sub = !critOk
      ? "ناقص " + num(c.unmet.length) + " من " + num(c.total) + (c.durOk ? "" : " + المدة") + ". متشخّصش قبل ما تكملهم."
      : pend.length
        ? "لسه " + num(pend.length) + " من " + num(ds.length) + " اضطراب ما اتحلّش في خطوة الفروق. كمّلهم قبل ما تثبّت التشخيص."
        : ins.length
          ? "راجع معيار " + iso((dis().criteria[dis().criteria.length - 1] || {}).letter || "F") + " قبل ما تثبّت التشخيص: " + num(ins.length) + " اضطراب لسه مطروح."
          : "كل المعايير متحققة، ومفيش اضطراب مسجّل بيفسّر الأعراض أحسن.";

    var unmet = c.unmet.length
      ? '<div class="dx-vblock bad"><div class="dx-vh">' + isoAr("المعايير الناقصة") + "</div>"
        + c.unmet.map(function (u) { return '<div class="dx-vitem"><strong>' + iso(u.letter) + "</strong> — " + u.why + "</div>"; }).join("") + "</div>"
      : '<div class="dx-vblock"><div class="dx-vh">' + isoAr("المعايير اللي اتحققت") + '</div><div class="dx-metrow">'
        + c.met.map(function (l) { return '<span class="dx-metchip">' + iso(l) + "</span>"; }).join("") + "</div></div>";
    var durBad = !c.durOk ? '<div class="dx-vblock bad"><div class="dx-vh">' + isoAr("المدة") + "</div><p>" + c.durWhy + "</p></div>" : "";

    var diffBlock = '<div class="dx-vblock"><div class="dx-vh">' + isoAr("الفروق ") + en("Differentials") + "</div>"
      + (ins.length
        ? '<div class="dx-vitem"><strong>' + isoAr("مطروح (لازم تفرّقه)") + ":</strong> "
          + ins.map(function (r) { return isoAr(r.d.ar) + " " + en(r.d.en); }).join(" · ") + "</div>"
        : '<div class="dx-vitem">' + isoAr("مفيش تفسير بديل مسجّل كعلامة موجودة.") + "</div>")
      + (outs.length ? '<div class="dx-vitem"><strong>' + isoAr("مستبعد") + ":</strong> " + outs.map(function (r) { return isoAr(r.d.ar); }).join(" · ") + "</div>" : "")
      + (pend.length ? '<div class="dx-vitem"><strong>' + isoAr("ناقص") + ":</strong> " + pend.map(function (r) { return isoAr(r.d.ar); }).join(" · ") + "</div>" : "")
      + "</div>";

    var sevBlock = '<div class="dx-vblock' + (g.band && (g.band.id === "sev" || g.band.id === "high") ? " bad" : "") + '"><div class="dx-vh">' + isoAr("الشدة ") + en(SC.name) + "</div>"
      + (g.answered === SC.items.length
        ? '<div class="dx-vitem"><strong>' + iso(SC.name) + ':</strong> <bdi dir="ltr">' + ari(g.total) + " / " + ari(SC.max) + "</bdi> — "
          + isoAr(g.band.ar) + " " + en(g.band.en) + "</div>"
          + '<div class="dx-vitem">' + isoAr(SC.advice[g.band.id]) + "</div>"
          + (SC.subscale && g.sub != null
            ? '<div class="dx-vitem"><strong>' + iso(SC.subscale.name) + ":</strong> " + num(g.sub)
              + (g.sub >= SC.subscale.cut ? " — " + isoAr(SC.subscale.pos) : " — " + isoAr(SC.subscale.neg)) + "</div>"
            : "")
          + (S.base[SC.name]
            ? '<div class="dx-vitem"><strong>' + isoAr("خط الأساس") + " (" + isoAr(S.base[SC.name].at) + "):</strong> " + num(S.base[SC.name].score)
              + " · " + isoAr("الفرق") + " " + num(Math.abs(g.total - S.base[SC.name].score)) + " "
              + (Math.abs(g.total - S.base[SC.name].score) >= (SC.mcid || 4) ? isoAr("نقطة — تغيّر ذو معنى (MCID تقديري، Toussaint 2020).") : isoAr("نقطة — أقل من ") + num(SC.mcid || 4) + isoAr(" نقاط (تحت الـMCID التقديري).")) + "</div>"
            : "")
        : '<div class="dx-vitem">' + en(SC.name) + isoAr(" لسه ما اكتملش (") + num(g.answered) + " " + isoAr("من ") + num(SC.items.length) + ").</div>")
      + "</div>";

    var flBlock = fl.length
      ? '<div class="dx-vblock bad"><div class="dx-vh">' + isoAr("علامات الخطر ") + en("Red flags") + "</div>"
        + fl.map(function (f) { return '<div class="dx-vitem">' + isoAr(f.ar) + " — <strong>" + isoAr(f.act) + "</strong></div>"; }).join("") + "</div>"
      : "";

    var nextTxt = fl.length ? isoAr(DX.next.flag)
      : !critOk ? isoAr(DX.next.crit)
      : pend.length ? isoAr(DX.next.pend)
      : ins.length ? isoAr(DX.next.ins)
      : isoAr(DX.next.ok);

    return '<div class="card dx-verdict ' + (critOk && !ins.length && !pend.length && !fl.length ? "good" : "bad") + '">'
      + '<div class="dx-vtitle">' + isoAr(headline) + "</div>"
      + '<p class="dx-vsub">' + sub + "</p>"
      + unmet + durBad + diffBlock + sevBlock + flBlock
      + '<div class="dx-vblock"><div class="dx-vh">' + isoAr("الخطوة الجاية") + '</div><p class="dx-vitem">' + nextTxt + "</p></div>"
      + '<div class="dx-vbtns">'
      + '<button type="button" class="dx-btn ghost" data-act="prev">' + isoAr("رجوع") + "</button>"
      + (g.answered === SC.items.length
        ? '<button type="button" class="dx-btn" data-act="base">' + isoAr("سجّل خط الأساس") + "</button>"
        : '<button type="button" class="dx-btn" data-act="jump">' + isoAr("افتح الشدة") + "</button>") + "</div>"
      + '<div class="dx-vbtns"><button type="button" class="dx-btn ghost" data-act="reset">' + isoAr("ابدأ من جديد") + "</button></div>"
      + '<p class="dx-disclaim">' + isoAr(DX.disclaim) + "</p>"
      + srcHTML(DX.resultSources || [])
      + "</div>";
  }

  function navHTML(sts) {
    var last = S.step >= sts.length - 1;
    return '<div class="dx-nav">'
      + '<button type="button" class="dx-btn ghost" data-act="prev"' + (S.step === 0 ? " disabled" : "") + ">" + isoAr("السابق") + "</button>"
      + '<button type="button" class="dx-btn" data-act="next">' + (last ? isoAr("شوف النتيجة") : isoAr("التالي")) + "</button></div>";
  }

  function updateDurNote() {
    var el = document.getElementById("dx-dur-note");
    var x = dis();
    if (!el || !x || !x.duration) return;
    var d = days(x), need = x.duration.days;
    if (d == null) { el.className = "dx-note"; el.innerHTML = isoAr("لسه مسجلتش المدة."); return; }
    if (d >= need) { el.className = "dx-note ok"; el.innerHTML = isoAr("المدة كافية."); }
    else { el.className = "dx-note bad"; el.innerHTML = isoAr("المدة أقل من المطلوب (") + isoAr(x.duration.label) + ")."; }
  }

  function render() {
    var root = document.getElementById("dx-root");
    if (!root) return;
    var sts = steps();
    if (S.step < 0) S.step = 0;
    if (S.step > sts.length) S.step = sts.length;
    var top = topHTML(sts);
    if (S.step >= sts.length) { root.innerHTML = top + resultHTML(); return; }
    var step = sts[S.step], body = "";
    if (step.k === "pick") body = pickHTML();
    else if (step.k === "c") body = critHTML(dis(), step.c);
    else if (step.k === "d") body = durHTML(dis());
    else if (step.k === "diff") body = diffHTML();
    else if (step.k === "sc") body = scHTML();
    else body = resultHTML();
    root.innerHTML = top + body + (step.k === "r" ? "" : navHTML(sts));
    if (step.k === "d") updateDurNote();
  }

  function onClick(e) {
    var b = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "reset") { S = { d: (DS.length === 1 ? DS[0].id : null), step: 0, c: {}, dur: {}, df: {}, sc: {}, fl: {}, base: S.base || {} }; save(); render(); return; }
    if (act === "pick") { S.d = b.getAttribute("data-id"); S.step = 1; save(); render(); return; }
    if (act === "next") { S.step = Math.min(S.step + 1, steps().length); save(); render(); return; }
    if (act === "prev") { S.step = Math.max(0, S.step - 1); save(); render(); return; }
    if (act === "item") {
      var x = dis(), l = b.getAttribute("data-l"), n = b.getAttribute("data-n"), v = b.getAttribute("data-v") === "1";
      var cs = csOf(x, l); cs.items[n] = cs.items[n] === v ? null : v; save(); render(); return;
    }
    if (act === "yn") {
      var x2 = dis(), l2 = b.getAttribute("data-l"), v2 = b.getAttribute("data-v") === "1";
      var cs2 = csOf(x2, l2); cs2.yn = cs2.yn === v2 ? null : v2; save(); render(); return;
    }
    if (act === "df") {
      var id = b.getAttribute("data-id"), i = +b.getAttribute("data-i"), dv = b.getAttribute("data-v") === "1" ? 1 : 0;
      if (!S.df[id]) S.df[id] = {};
      S.df[id][i] = S.df[id][i] === dv ? null : dv; save(); render(); return;
    }
    if (act === "fl") { var fid = b.getAttribute("data-id"); S.fl[fid] = S.fl[fid] !== true; save(); render(); return; }
    if (act === "sc") {
      var sn = +b.getAttribute("data-n"), sv = +b.getAttribute("data-v");
      S.sc[sn] = S.sc[sn] === sv ? null : sv; save(); render(); return;
    }
    if (act === "jump") {
      var sts2 = steps();
      for (var k = 0; k < sts2.length; k++) { if (sts2[k].k === "sc") { S.step = k; break; } }
      save(); render(); return;
    }
    if (act === "base") {
      var g = scEval();
      if (g.answered === SC.items.length) {
        var d = new Date();
        if (!S.base) S.base = {};
        S.base[SC.name] = { score: g.total, at: d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2) };
        save(); render();
      }
      return;
    }
  }

  function onInput(e) {
    var t = e.target;
    if (!t || (t.id !== "dx-dur-n" && t.id !== "dx-dur-u")) return;
    var nEl = document.getElementById("dx-dur-n"), uEl = document.getElementById("dx-dur-u");
    if (!nEl || !uEl) return;
    var x = dis(); if (!x) return;
    S.dur[x.id] = { n: nEl.value === "" ? null : +nEl.value, u: uEl.value };
    save(); updateDurNote();
  }

  function init() {
    load();
    var root = document.getElementById("dx-root");
    if (!root) return;
    root.addEventListener("click", onClick);
    root.addEventListener("input", onInput);
    root.addEventListener("change", onInput);
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.__dxRender = render;
})();

