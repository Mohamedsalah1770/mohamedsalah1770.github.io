const FLASHCARDS = [
 {
  "id": "fc1",
  "cat": "🧬 الآليات وحدود الدليل",
  "catKey": "neuro",
  "diff": "Foundation",
  "trap": true,
  "obj": "ناقل السيروتونين",
  "front": "إيه الفرق بين هدف الدوا وفرضية تأخر تأثير Escitalopram؟",
  "back": "Escitalopram بيثبط إعادة قبط السيروتونين. تغيّر حساسية المستقبلات الذاتية فرضية لتأخر الأثر، مش اختبار لاستجابة الشخص.<br><small dir=\"ltr\">Stahl 8e, p. 283; Lexapro US label §12.1; Commons & Linnros 2019, pp. 3048–3052</small>"
 },
 {
  "id": "fc2",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Intermediate",
  "trap": false,
  "obj": "مقارنة الاختيارات",
  "front": "فيه اختيارين من نفس الفئة للقلق العام. تقارنهم إزاي؟",
  "back": "راجع التداخلات، التحمل، الاستجابة السابقة، وتفضيل الشخص؛ ما ترتبهمش لمجرد إنهم من نفس الفئة.<br><small dir=\"ltr\">NICE CG113, §1.2.24</small>"
 },
 {
  "id": "fc3",
  "cat": "🧬 الآليات وحدود الدليل",
  "catKey": "neuro",
  "diff": "Foundation",
  "trap": false,
  "obj": "ناقلات SNRI",
  "front": "إيه اللي يجمع Venlafaxine وDuloxetine، وإيه اللي ما يتنقلش بينهم؟",
  "back": "الاتنين بيثبطوا إعادة قبط السيروتونين والنورأدرينالين. الجرعات وموانع الكبد والكلى ما تتنقلش بينهم.<br><small dir=\"ltr\">Stahl 8e, pp. 277, 281, 873, 876</small>"
 },
 {
  "id": "fc4",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Intermediate",
  "trap": false,
  "obj": "تنشيط البداية",
  "front": "إيه اللي الدليل بينصح تقوله في أول زيارة للهلع؟",
  "back": "ممكن يحصل قلق عابر في البداية، وممكن تقل آثاره ببداية منخفضة وتدرج بطيء. تابع أي تدهور غير متوقع بدل طمأنة عامة.<br><small dir=\"ltr\">NICE CG113, §§1.3.23–1.3.27; Stahl 8e, pp. 285–286</small>"
 },
 {
  "id": "fc5",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Foundation",
  "trap": false,
  "obj": "الاستمرار في القلق العام",
  "front": "NICE بتوصي بمدة قد إيه للدواء الفعّال في القلق العام؟",
  "back": "سنة على الأقل لو العلاج الدوائي فعّال؛ دي توصية للقلق العام مش مدة موحدة لكل اضطراب.<br><small dir=\"ltr\">NICE CG113, §1.2.33</small>"
 },
 {
  "id": "fc6",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Foundation",
  "trap": false,
  "obj": "الاستمرار في الهلع",
  "front": "من إمتى تبدأ مدة استمرار مضاد الاكتئاب في الهلع، لو المريض بيتحسن؟",
  "back": "من الوصول للجرعة المثلى: ست شهور على الأقل بحسب NICE، وبعدها ممكن السحب التدريجي.<br><small dir=\"ltr\">NICE CG113, §1.3.27</small>"
 },
 {
  "id": "fc7",
  "cat": "🧬 الآليات وحدود الدليل",
  "catKey": "neuro",
  "diff": "Foundation",
  "trap": false,
  "obj": "مستقبل GABA-A",
  "front": "إزاي تميّز آلية Clonazepam عن اعتبار التهدئة تعافي؟",
  "back": "بيقوّي التأثير المثبط لـGABA عند مستقبل GABA-A. النعاس معروف كأثر جانبي ومش دليل لوحده على تحسن الاضطراب.<br><small dir=\"ltr\">Stahl 8e, pp. 173–174; Vinkers & Olivier 2012, §4.2.1, DOI 10.1155/2012/416864</small>"
 },
 {
  "id": "fc8",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Foundation",
  "trap": true,
  "obj": "المهدئ في القلق العام",
  "front": "هل NICE بتوصي بمهدئ بنزوديازيبيني روتيني للقلق العام؟",
  "back": "لأ. الاستثناء في التوصية تدبير قصير وقت الأزمات، مش جسر تلقائي في كل وصفة.<br><small dir=\"ltr\">NICE CG113, §1.2.26</small>"
 },
 {
  "id": "fc9",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Intermediate",
  "trap": true,
  "obj": "المهدئ في الهلع",
  "front": "إزاي تفرّق بين استعمال دوائي مذكور في كتاب وتوصية علاجية للهلع؟",
  "back": "Stahl بيسرد Clonazepam ضمن استخدامات الهلع، لكن NICE لا توصي بالبنزوديازيبينات لعلاج اضطراب الهلع. الاستعمال المذكور مش ترتيب علاجي تلقائي.<br><small dir=\"ltr\">Stahl 8e, p. 173; NICE CG113, §1.3.20</small>"
 },
 {
  "id": "fc10",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Advanced",
  "trap": true,
  "obj": "وسيلة الأمان",
  "front": "المريض بيقول دخل المكان بس عشان كان واخد مهدئ. إيه السؤال المهم؟",
  "back": "اسأله بينسب النجاة لإيه. Abramowitz بيطرح إن أخذ المهدئ ممكن يخلي الشخص يستنتج إن الموقف ما زال خطرًا. ده تفسير محتمل لسلوك الأمان، مش دليل إن الدوا منع التعلم، ومش أمر وقف فجأة.<br><small dir=\"ltr\">Abramowitz 2e, p. 45; Joint BZD Tapering Guideline 2025, Recs. 6–9</small>"
 },
 {
  "id": "fc11",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Intermediate",
  "trap": false,
  "obj": "وتيرة السحب",
  "front": "إيه الفرق بين اقتراح بداية السحب وحد السرعة المعتاد؟",
  "back": "اقتراح البداية غير الحد المعتاد، ومدة رصد الأعراض مش بالضرورة وقت الخطوة الجاية. راجع الفرق بين Maudsley والإرشاد المشترك في الجداول.<br><small dir=\"ltr\">Maudsley 15e, pp. 467–469; Joint BZD Tapering Guideline 2025, Recs. 6–9</small>"
 },
 {
  "id": "fc12",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Advanced",
  "trap": false,
  "obj": "السحب عند ظهور أعراض",
  "front": "مريض ظهرت عنده أعراض انسحاب واضحة بعد خطوة خفض. تختبر إيه؟",
  "back": "راجع أعراضه والوتيرة. الدليل يذكر احتمال التباطؤ أو الوقف المؤقت أو تصغير الخطوة، ومراجعة كل خفض.<br><small dir=\"ltr\">Joint BZD Tapering Guideline 2025, Rec. 9 and Implementation Considerations</small>"
 },
 {
  "id": "fc13",
  "cat": "🧬 الآليات وحدود الدليل",
  "catKey": "neuro",
  "diff": "Foundation",
  "trap": false,
  "obj": "الوحدة الفرعية",
  "front": "هل Pregabalin وGabapentin بيشتغلوا على مستقبل البنزوديازيبين؟",
  "back": "لأ. بيرتبطوا بالوحدة الفرعية alpha-2-delta في قنوات الكالسيوم المعتمدة على الجهد.<br><small dir=\"ltr\">Stahl 8e, pp. 345, 675; Stahl Essential 5e, p. 397</small>"
 },
 {
  "id": "fc14",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Foundation",
  "trap": false,
  "obj": "مكان Pregabalin",
  "front": "متى NICE بتذكر Pregabalin كاختيار في القلق العام؟",
  "back": "لو الشخص لا يتحمل SSRIs أو SNRIs، مع مراجعة تاريخ سوء الاستخدام ومتابعة الاعتماد.<br><small dir=\"ltr\">NICE CG113, §1.2.25</small>"
 },
 {
  "id": "fc15",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "تثبيط التنفس",
  "front": "لو المريض بياخد أفيون، إيه اللي يهم في بطاقة Pregabalin؟",
  "back": "الأفيون أو مثبطات تانية ممكن تزود التهدئة وكبح التنفس؛ راجع المخاطر مع وظيفة الكلى، مش التفاعل الإنزيمي بس.<br><small dir=\"ltr\">Stahl 8e, p. 677</small>"
 },
 {
  "id": "fc16",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Advanced",
  "trap": false,
  "obj": "جرعة Buspirone",
  "front": "مصدرين كتبوا بدايتين مختلفتين لـBuspirone. تكتب إيه؟",
  "back": "سمّي النشرة أو المرجع والمستحضر. النشرة الأمريكية المذكورة تبدأ 7.5 mg مرتين يوميًا؛ ما تخلطهاش ببداية دليل آخر.<br><small dir=\"ltr\">Buspirone US label, Dosage and Administration; Stahl 8e, p. 126</small>"
 },
 {
  "id": "fc17",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": true,
  "obj": "مانع Buspirone",
  "front": "قبل صرف Buspirone إيه سؤال مهم عن أدوية الاكتئاب؟",
  "back": "اسأل عن مثبطات MAO وفترة الفصل؛ النشرة الأمريكية بتذكر خطر متلازمة السيروتونين أو ارتفاع الضغط.<br><small dir=\"ltr\">Buspirone US label, Contraindications</small>"
 },
 {
  "id": "fc18",
  "cat": "🧬 الآليات وحدود الدليل",
  "catKey": "neuro",
  "diff": "Advanced",
  "trap": true,
  "obj": "Propranolol والهلع",
  "front": "التجارب الصغيرة ملقتش فرق واضح مع البنزوديازيبينات. ده معناه إيه؟",
  "back": "الدليل مش كفاية للاستخدام الروتيني، وعدم فرق دال مش إثبات للتكافؤ.<br><small dir=\"ltr\">Steenen et al. 2016, Discussion; doi:10.1177/0269881115612236</small>"
 },
 {
  "id": "fc19",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Foundation",
  "trap": false,
  "obj": "حاصر بيتا مع الربو",
  "front": "مريض ربو بيطلب Propranolol عشان الخفقان. فين المعلومة الحاسمة؟",
  "back": "الربو القصبي من الموانع المدرجة في مرجع Propranolol، مش سبب لتجربة جرعة منزلية.<br><small dir=\"ltr\">Stahl 8e, p. 683</small>"
 },
 {
  "id": "fc20",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Clonidine ووقف العلاج",
  "front": "ليه وجود حاصر بيتا مهم عند مراجعة إيقاف Clonidine؟",
  "back": "المرجع بينبّه إن الجمع ممكن يزود شدة الارتداد عند إيقاف Clonidine؛ راجع خطة تغيير الأدوية مع الطبيب.<br><small dir=\"ltr\">Stahl 8e, p. 181</small>"
 },
 {
  "id": "fc21",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Guanfacine والتداخل",
  "front": "إيه أثر مثبط CYP3A4 متوسط أو قوي مع Guanfacine ممتد المفعول؟",
  "back": "في Guanfacine ممتد المفعول، مثبطات CYP3A4 المتوسطة والقوية ممكن تزود التعرض للدوا؛ محفزات الإنزيم ممكن تقلله. راجع قوة التداخل والمستحضر قبل تفسير أي تغير.<br><small dir=\"ltr\" class=\"l02-src\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ed65ca51-b9b0-43b9-9826-03a7be256a2a\">Intuniv EU SmPC §§4.2, 4.5; Guanfacine ER US label §§2.7, 7</a></small>"
 },
 {
  "id": "fc22",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Advanced",
  "trap": true,
  "obj": "القلق المقاوم",
  "front": "هل يضاف مضاد ذهان لكل مريض قلق عام في الرعاية الأولية بعد أول تجربة؟",
  "back": "NICE لا توصي بمضاد ذهان في الرعاية الأولية للقلق العام. الحالات المعقدة تحتاج مراجعة اختصاصية للخطة السابقة والمخاطر.<br><small dir=\"ltr\">NICE CG113, §§1.2.27, 1.2.38–1.2.42</small>"
 },
 {
  "id": "fc23",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Foundation",
  "trap": false,
  "obj": "أكاثيزيا",
  "front": "مريض بدأ Aripiprazole وبقى حاسس إنه مش قادر يقعد. إيه احتمال لازم يتراجع؟",
  "back": "الأكاثيزيا أثر ممكن مع Aripiprazole. ما تعتبرش التململ تلقائيًا تدهور قلق يستدعي رفع الجرعة.<br><small dir=\"ltr\">Stahl 8e, p. 57</small>"
 },
 {
  "id": "fc24",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "التداخل مع Aripiprazole",
  "front": "ليه لازم تراجع مضادات الاكتئاب المصاحبة قبل معايرة Aripiprazole؟",
  "back": "بعض مثبطات CYP2D6 أو CYP3A4 ممكن ترفع مستوى Aripiprazole؛ المحفزات القوية لـCYP3A4 ممكن تقلله.<br><small dir=\"ltr\">Stahl 8e, p. 59</small>"
 },
 {
  "id": "fc25",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Intermediate",
  "trap": false,
  "obj": "الهلع وتدرج Sertraline",
  "front": "ما البداية اللي مدخل Sertraline بيذكرها للهلع؟",
  "back": "25 mg/day ثم 50 mg/day بعد أسبوع؛ بعد كده راجع التحمل والاستجابة وجدول المرجع.<br><small dir=\"ltr\">Stahl 8e, pp. 755–756</small>"
 },
 {
  "id": "fc26",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Intermediate",
  "trap": true,
  "obj": "Escitalopram وQT",
  "front": "إيه علامة تمنع نسخ جدول Escitalopram بدون مراجعة؟",
  "back": "إطالة QT المعروفة، أو الجمع مع دواء معروف بإطالة QT، من الموانع في النشرة البريطانية المستخدمة هنا.<br><small dir=\"ltr\">Escitalopram SmPC, §§4.3–4.5</small>"
 },
 {
  "id": "fc27",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Paroxetine والانقطاع",
  "front": "ليه تاريخ أعراض الانقطاع بيدخل في اختيار Paroxetine؟",
  "back": "NICE بتنبه لميله لأعراض الانقطاع؛ ناقش الإيقاف التدريجي والتجارب السابقة.<br><small dir=\"ltr\">NICE CG113, §§1.2.24, 1.3.28–1.3.30</small>"
 },
 {
  "id": "fc28",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Fluvoxamine وCYP1A2",
  "front": "مريض بياخد Theophylline. إيه اللي يتراجع قبل Fluvoxamine؟",
  "back": "Fluvoxamine ممكن يقلل تصفية Theophylline عن طريق CYP1A2 ويرفع مستواه.<br><small dir=\"ltr\">Stahl 8e, p. 342</small>"
 },
 {
  "id": "fc29",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Intermediate",
  "trap": true,
  "obj": "Duloxetine والكبد",
  "front": "هل جدول الجرعة الشائع لـDuloxetine قابل للنقل لشخص عنده قصور كبدي؟",
  "back": "لأ؛ دليل Stahl بيذكر عدم استخدامه في القصور الكبدي، وبيفصل القصور الكلوي الشديد كمان.<br><small dir=\"ltr\">Stahl 8e, p. 281</small>"
 },
 {
  "id": "fc30",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Venlafaxine والضغط",
  "front": "إيه اللي تراجعه قبل بدء Venlafaxine ومع الرفع؟",
  "back": "الضغط؛ المرجع بينصح بضبطه قبل البداية ومتابعته أثناء العلاج.<br><small dir=\"ltr\">Stahl 8e, pp. 875–876</small>"
 },
 {
  "id": "fc31",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Foundation",
  "trap": false,
  "obj": "القلق الاجتماعي",
  "front": "إيه البداية المفضلة في NICE للبالغين المصابين بالقلق الاجتماعي؟",
  "back": "العلاج المعرفي السلوكي الفردي المخصص؛ لو الشخص اختار الدوا بعد مناقشة البدائل تُراجع خيارات SSRI المذكورة.<br><small dir=\"ltr\">NICE CG159, §§1.3.2–1.3.6</small>"
 },
 {
  "id": "fc32",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Advanced",
  "trap": false,
  "obj": "الوسواس والوظيفة",
  "front": "ليه تأثير الوسواس على الوظيفة مهم لاختيار البداية؟",
  "back": "الدليل بيفصل الشدة: من تدخل نفسي يتضمن التعرض ومنع الاستجابة، إلى الاختيار بينه وبين SSRI، إلى الجمع عند التأثير الشديد.<br><small dir=\"ltr\">NICE CG31, §§1.5.1.1–1.5.1.4</small>"
 },
 {
  "id": "fc33",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Intermediate",
  "trap": false,
  "obj": "كرب ما بعد الصدمة",
  "front": "شخص بالغ مصاب بكرب ما بعد الصدمة وبيفضل الدوا. NICE بتذكر إيه؟",
  "back": "يمكن النظر في Venlafaxine أو SSRI زي Sertraline، مع مراجعة العلاج بانتظام؛ ده مش توصية وقائية لكل من اتعرض لصدمة.<br><small dir=\"ltr\">NICE NG116, §§1.6.24–1.6.25</small>"
 },
 {
  "id": "fc34",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Prazosin والهبوط",
  "front": "إيه السؤال المهم لو فيه Prazosin مع دواء تاني بيخفض الضغط؟",
  "back": "راجع احتمال جمع التأثيرات وهبوط الضغط، خصوصًا مع حاصرات بيتا أو alpha-1 أو مثبطات PDE-5.<br><small dir=\"ltr\">Stahl 8e, p. 672</small>"
 },
 {
  "id": "fc35",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Intermediate",
  "trap": true,
  "obj": "Hydroxyzine والهلع",
  "front": "هل إحساس التهدئة من Hydroxyzine كفاية لتوصية به في الهلع؟",
  "back": "لأ؛ NICE لا توصي بمضادات الهيستامين المهدئة لعلاج اضطراب الهلع.<br><small dir=\"ltr\">NICE CG113, §1.3.21</small>"
 },
 {
  "id": "fc36",
  "cat": "🧬 الآليات وحدود الدليل",
  "catKey": "neuro",
  "diff": "Advanced",
  "trap": true,
  "obj": "Mirtazapine وآثار البداية",
  "front": "لو المريض نام أحسن مع Mirtazapine، هل ده يثبت إنه منع تنشيط الـSSRI؟",
  "back": "لأ؛ التهدئة أثر معروف، وتحسن النوم مش قياس لوقاية من التنشيط.<br><small dir=\"ltr\">Stahl 8e, pp. 526–527; Hieronymus et al. 2024, doi:10.1016/j.eclinm.2024.102904</small>"
 },
 {
  "id": "fc37",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Escitalopram: الهلع ودواعي مختلفة",
  "front": "إيه اللي تراجعه مع Escitalopram في موضوع الهلع ودواعي مختلفة؟",
  "back": "جرعة الهلع في النشرة البريطانية لها بداية منفصلة عن القلق العام.<br><small dir=\"ltr\">Escitalopram SmPC, §4.2</small>"
 },
 {
  "id": "fc38",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Sertraline: معايرة",
  "front": "إيه اللي تراجعه مع Sertraline في موضوع معايرة؟",
  "back": "البداية للهلع في المرجع أقل من البداية للاكتئاب أو الوسواس.<br><small dir=\"ltr\">Stahl 8e, p. 755</small>"
 },
 {
  "id": "fc39",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Paroxetine: تداخل",
  "front": "إيه اللي تراجعه مع Paroxetine في موضوع تداخل؟",
  "back": "Tamoxifen من أدوية لازم تتراجع، إذ ممكن يقل تحويله لمستقلبه النشط.<br><small dir=\"ltr\">Maudsley 15e, p. 401; Stahl 8e, p. 623</small>"
 },
 {
  "id": "fc40",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": true,
  "obj": "Fluoxetine: تبديل",
  "front": "إيه اللي تراجعه مع Fluoxetine في موضوع تبديل؟",
  "back": "قبل البدء بمثبط MAO بعد وقف Fluoxetine، الدليل بيذكر فاصل خمس أسابيع على الأقل.<br><small dir=\"ltr\">Stahl 8e, p. 318</small>"
 },
 {
  "id": "fc41",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": true,
  "obj": "Fluvoxamine: منع الجمع",
  "front": "إيه اللي تراجعه مع Fluvoxamine في موضوع منع الجمع؟",
  "back": "Tizanidine من الموانع المذكورة في المرجع، مش مجرد تعديل بسيط للجرعة.<br><small dir=\"ltr\">Stahl 8e, p. 342</small>"
 },
 {
  "id": "fc42",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Venlafaxine: المستحضر",
  "front": "إيه اللي تراجعه مع Venlafaxine في موضوع المستحضر؟",
  "back": "الممتد له جدول مختلف عن الفوري. راجع الاسم الكامل قبل المعايرة.<br><small dir=\"ltr\">Stahl 8e, p. 875</small>"
 },
 {
  "id": "fc43",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Desvenlafaxine: الكلى",
  "front": "إيه اللي تراجعه مع Desvenlafaxine في موضوع الكلى؟",
  "back": "تعديل الجرعة حسب معدل الترشيح له جدول خاص بالدواء، مش جدول Venlafaxine.<br><small dir=\"ltr\">Maudsley 15e, Table 8.9, p. 772</small>"
 },
 {
  "id": "fc44",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Duloxetine: الأمان",
  "front": "إيه اللي تراجعه مع Duloxetine في موضوع الأمان؟",
  "back": "وجود قصور كبدي يغيّر قرار استخدام الدواء، مش مجرد اختيار وقت الجرعة.<br><small dir=\"ltr\">Stahl 8e, p. 281</small>"
 },
 {
  "id": "fc45",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Foundation",
  "trap": false,
  "obj": "Clonazepam: الآثار",
  "front": "إيه اللي تراجعه مع Clonazepam في موضوع الآثار؟",
  "back": "النعاس وترنح المشي وضعف الذاكرة آثار ممكن تحصل؛ التحسن الوظيفي سؤال تاني.<br><small dir=\"ltr\">Stahl 8e, pp. 173–174; Vinkers & Olivier 2012, §4.2.1, DOI 10.1155/2012/416864</small>"
 },
 {
  "id": "fc46",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": true,
  "obj": "Alprazolam: التداخل",
  "front": "إيه اللي تراجعه مع Alprazolam في موضوع التداخل؟",
  "back": "مثبطات CYP3A4 ممكن تقلل التصفية وتزود التعرض والتهدئة.<br><small dir=\"ltr\">Stahl 8e, p. 13</small>"
 },
 {
  "id": "fc47",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Diazepam: المانع",
  "front": "إيه اللي تراجعه مع Diazepam في موضوع المانع؟",
  "back": "القصور التنفسي الشديد وانقطاع النفس أثناء النوم من الموانع المذكورة.<br><small dir=\"ltr\">Stahl 8e, p. 246</small>"
 },
 {
  "id": "fc48",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Bromazepam: القصور",
  "front": "إيه اللي تراجعه مع Bromazepam في موضوع القصور؟",
  "back": "النشرة الأيرلندية تنصح بأقل جرعة في القصور الكبدي أو الكلوي الخفيف أو المتوسط، وتمنع الاستخدام في القصور الكبدي الشديد.<br><small dir=\"ltr\">Lexotan SmPC, §§4.2–4.3</small>"
 },
 {
  "id": "fc49",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Lorazepam: تداخل",
  "front": "إيه اللي تراجعه مع Lorazepam في موضوع تداخل؟",
  "back": "Valproate وProbenecid ممكن يقللوا التصفية ويرفعوا التركيز.<br><small dir=\"ltr\">Stahl 8e, p. 453</small>"
 },
 {
  "id": "fc50",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Pregabalin: الطرح",
  "front": "إيه اللي تراجعه مع Pregabalin في موضوع الطرح؟",
  "back": "الطرح الكلوي بيخلي وظيفة الكلى عامل مهم قبل الجرعة.<br><small dir=\"ltr\">Stahl 8e, p. 677</small>"
 },
 {
  "id": "fc51",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Foundation",
  "trap": false,
  "obj": "Gabapentin: الشكل الصيدلاني",
  "front": "إيه اللي تراجعه مع Gabapentin في موضوع الشكل الصيدلاني؟",
  "back": "ما تنقلش جرعة الشكل الفوري للممتد، وراجع جدول الكلى الخاص بالشكل.<br><small dir=\"ltr\">Stahl 8e, pp. 346, 348</small>"
 },
 {
  "id": "fc52",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Foundation",
  "trap": false,
  "obj": "Buspirone: مع أو من غير أكل",
  "front": "إيه اللي تراجعه مع Buspirone في موضوع مع أو من غير أكل؟",
  "back": "خلي تناوله ثابت بنفس العلاقة بالأكل؛ الامتصاص بيتأثر.<br><small dir=\"ltr\">Stahl 8e, p. 126</small>"
 },
 {
  "id": "fc53",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Clonidine: بطء القلب",
  "front": "إيه اللي تراجعه مع Clonidine في موضوع بطء القلب؟",
  "back": "الدوا مع أدوية بتأثر على العقد القلبية ممكن يزيد خطر البطء أو الحصار.<br><small dir=\"ltr\">Stahl 8e, p. 181</small>"
 },
 {
  "id": "fc54",
  "cat": "⚖️ الجرعات والمستحضرات والسحب",
  "catKey": "dosing",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Guanfacine: الفوري والممتد",
  "front": "إيه اللي تراجعه مع Guanfacine في موضوع الفوري والممتد؟",
  "back": "الجداول مش متبادلة مباشرة؛ راجع الاستعمال والشكل قبل المعايرة.<br><small dir=\"ltr\">Stahl 8e, p. 358</small>"
 },
 {
  "id": "fc55",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Quetiapine: الاستقلاب",
  "front": "إيه اللي تراجعه مع Quetiapine في موضوع الاستقلاب؟",
  "back": "مثبطات CYP3A4 ممكن ترفع مستويات الدوا. راجع كمان أدوية الضغط وإطالة QTc.<br><small dir=\"ltr\">Stahl 8e, p. 699</small>"
 },
 {
  "id": "fc56",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Foundation",
  "trap": false,
  "obj": "Aripiprazole: الأكاثيزيا",
  "front": "إيه اللي تراجعه مع Aripiprazole في موضوع الأكاثيزيا؟",
  "back": "اسأل عن التململ الحركي كأثر محتمل، خصوصًا مع الأرق أو التنشيط.<br><small dir=\"ltr\">Stahl 8e, p. 57</small>"
 },
 {
  "id": "fc57",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Risperidone: وظيفة الكلى",
  "front": "إيه اللي تراجعه مع Risperidone في موضوع وظيفة الكلى؟",
  "back": "التصفية بتقل في القصور المتوسط أو الشديد؛ الجدول بيفرق بين الفموي وأشكال الحقن.<br><small dir=\"ltr\">Maudsley 15e, Table 8.8, p. 771</small>"
 },
 {
  "id": "fc58",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Vortioxetine: مستوى الدواء",
  "front": "إيه اللي تراجعه مع Vortioxetine في موضوع مستوى الدواء؟",
  "back": "مثبطات CYP2D6 القوية ممكن تزود مستواه.<br><small dir=\"ltr\">Stahl 8e, p. 893</small>"
 },
 {
  "id": "fc59",
  "cat": "🚨 الأمان والتداخلات",
  "catKey": "safety",
  "diff": "Advanced",
  "trap": false,
  "obj": "Agomelatine: الكبد",
  "front": "إيه اللي تراجعه مع Agomelatine في موضوع الكبد؟",
  "back": "راجع وظائف الكبد قبل البدء وأثناء العلاج؛ النشرة المرجعية تمنعه في القصور الكبدي.<br><small dir=\"ltr\">Stahl 8e, pp. 6–7</small>"
 },
 {
  "id": "fc60",
  "cat": "💊 اختيار العلاج حسب الحالة",
  "catKey": "moa",
  "diff": "Intermediate",
  "trap": false,
  "obj": "Clomipramine: الهلع",
  "front": "إيه اللي تراجعه مع Clomipramine في موضوع الهلع؟",
  "back": "NICE بتذكره كاختيار بعد عدم مناسبة SSRI أو غياب التحسن بعد تجربة كافية، وتوضح إنه خارج الترخيص في التوصية.<br><small dir=\"ltr\">NICE CG113, §1.3.26</small>"
 }
];
const QZ_BANK = [
 {
  "q": "Which distinction best describes escitalopram?",
  "options": [
   "It inhibits serotonin reuptake; autoreceptor adaptation is a hypothesis for delayed benefit.",
   "It inhibits serotonin reuptake; autoreceptor adaptation predicts an individual’s response.",
   "It stimulates serotonin reuptake; autoreceptor adaptation explains immediate benefit.",
   "It blocks serotonin receptors; the onset of benefit confirms that mechanism."
  ],
  "correct": 0,
  "level": "foundation",
  "principle": "ناقل السيروتونين",
  "explanation": "Escitalopram بيثبط إعادة قبط السيروتونين. تغيّر حساسية المستقبلات الذاتية فرضية لتأخر الأثر، مش اختبار لاستجابة الشخص. المصدر: Stahl 8e, p. 283; Lexapro US label §12.1; Commons & Linnros 2019, pp. 3048–3052.",
  "distractorNote": "الناقل هو الهدف، وفرضية تغيّر المستقبلات الذاتية ما بتتنبأش بنتيجة شخص بعينه.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من ناقل السيروتونين."
 },
 {
  "q": "Two SSRIs are being considered for an adult with GAD. What should guide the comparison?",
  "options": [
   "The highest labelled dose and the simplest brand name.",
   "Previous response, tolerability, interactions and the patient’s preference.",
   "The available tablet strengths and the order in the formulary.",
   "Current symptom severity and the choice made for another patient."
  ],
  "correct": 1,
  "level": "intermediate",
  "principle": "مقارنة الاختيارات",
  "explanation": "راجع التداخلات، التحمل، الاستجابة السابقة، وتفضيل الشخص؛ ما ترتبهمش لمجرد إنهم من نفس الفئة. المصدر: NICE CG113, §1.2.24.",
  "distractorNote": "المقارنة تبقى على التحمل والتداخلات والتجربة السابقة وتفضيل الشخص.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من مقارنة الاختيارات."
 },
 {
  "q": "Which statement best compares venlafaxine and duloxetine?",
  "options": [
   "Their same class makes equivalent doses interchangeable.",
   "Both have identical hepatic precautions and formulations.",
   "Both inhibit serotonin and norepinephrine reuptake; prescribing details differ.",
   "They share norepinephrine effects but neither affects serotonin reuptake."
  ],
  "correct": 2,
  "level": "intermediate",
  "principle": "ناقلات SNRI",
  "explanation": "الاتنين بيثبطوا إعادة قبط السيروتونين والنورأدرينالين. الجرعات وموانع الكبد والكلى ما تتنقلش بينهم. المصدر: Stahl 8e, pp. 277, 281, 873, 876.",
  "distractorNote": "اشتراك آلية الناقلين مش معناه إن الجرعات أو الموانع واحدة.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من ناقلات SNRI."
 },
 {
  "q": "What should a patient with panic disorder be told when starting an antidepressant?",
  "options": [
   "Early anxiety is unexpected and indicates the diagnosis is wrong.",
   "Early anxiety establishes that the dose has already become effective.",
   "Early anxiety means the usual starting dose should be doubled.",
   "Anxiety may briefly increase; discuss monitoring and a gradual start."
  ],
  "correct": 3,
  "level": "intermediate",
  "principle": "تنشيط البداية",
  "explanation": "ممكن يحصل قلق عابر في البداية، وممكن تقل آثاره ببداية منخفضة وتدرج بطيء. تابع أي تدهور غير متوقع بدل طمأنة عامة. المصدر: NICE CG113, §§1.3.23–1.3.27; Stahl 8e, pp. 285–286.",
  "distractorNote": "NICE بتذكر زيادة عابرة محتملة، مش ضمان إن كل زيادة بسيطة أو إن الجرعة لازم تزيد.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من تنشيط البداية."
 },
 {
  "q": "For GAD, what does NICE advise when medication is effective?",
  "options": [
   "Continue it for at least one year.",
   "Continue it until the next routine visit.",
   "Continue it until the first symptom improves.",
   "Continue it only while the dose is increasing."
  ],
  "correct": 0,
  "level": "foundation",
  "principle": "الاستمرار في القلق العام",
  "explanation": "سنة على الأقل لو العلاج الدوائي فعّال؛ دي توصية للقلق العام مش مدة موحدة لكل اضطراب. المصدر: NICE CG113, §1.2.33.",
  "distractorNote": "التوصية تخص الاستمرار في علاج فعّال للقلق العام.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من الاستمرار في القلق العام."
 },
 {
  "q": "When does the NICE continuation period start for an improving patient with panic disorder?",
  "options": [
   "On the day the antidepressant is first prescribed.",
   "When the optimal dose has been reached.",
   "When the first follow-up appointment is booked.",
   "When the patient first reports adverse effects."
  ],
  "correct": 1,
  "level": "foundation",
  "principle": "الاستمرار في الهلع",
  "explanation": "من الوصول للجرعة المثلى: ست شهور على الأقل بحسب NICE، وبعدها ممكن السحب التدريجي. المصدر: NICE CG113, §1.3.27.",
  "distractorNote": "نقطة البداية بلوغ الجرعة المثلى مع تحسن، مش أول يوم في العلاج.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من الاستمرار في الهلع."
 },
 {
  "q": "Which statement describes clonazepam’s action?",
  "options": [
   "It inhibits serotonin reuptake at the transporter.",
   "It blocks adrenergic signalling at beta receptors.",
   "It enhances GABA-mediated inhibition at GABA-A receptors.",
   "It binds the alpha-2-delta calcium-channel subunit."
  ],
  "correct": 2,
  "level": "foundation",
  "principle": "مستقبل GABA-A",
  "explanation": "بيقوّي التأثير المثبط لـGABA عند مستقبل GABA-A. النعاس معروف كأثر جانبي ومش دليل لوحده على تحسن الاضطراب. المصدر: Stahl 8e, pp. 173–174; Vinkers & Olivier 2012, §4.2.1, DOI 10.1155/2012/416864.",
  "distractorNote": "التأثير على جابا-أ غير أهداف الناقل أو حاصرات بيتا أو قنوات الكالسيوم.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من مستقبل GABA-A."
 },
 {
  "q": "Which use of a benzodiazepine does NICE allow in GAD?",
  "options": [
   "A routine bridge whenever an SSRI is started.",
   "Long-term treatment when daytime anxiety persists.",
   "Routine initial treatment before psychological therapy.",
   "A short-term measure during a crisis."
  ],
  "correct": 3,
  "level": "foundation",
  "principle": "المهدئ في القلق العام",
  "explanation": "لأ. الاستثناء في التوصية تدبير قصير وقت الأزمات، مش جسر تلقائي في كل وصفة. المصدر: NICE CG113, §1.2.26.",
  "distractorNote": "استثناء الأزمة مش جسر روتيني ومش علاج مستمر.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من المهدئ في القلق العام."
 },
 {
  "q": "A prescribing text includes clonazepam for panic disorder. How does this compare with NICE?",
  "options": [
   "The text lists a use; NICE advises against benzodiazepines for panic disorder.",
   "The text lists a use; NICE therefore ranks it alongside licensed SSRIs.",
   "The text lists a use; NICE treats its immediate sedation as evidence of long-term benefit.",
   "The text lists a use; NICE requires it before antidepressants are considered."
  ],
  "correct": 0,
  "level": "intermediate",
  "principle": "المهدئ في الهلع",
  "explanation": "Stahl بيسرد Clonazepam ضمن استخدامات الهلع، لكن NICE لا توصي بالبنزوديازيبينات لعلاج اضطراب الهلع. الاستعمال المذكور مش ترتيب علاجي تلقائي. المصدر: Stahl 8e, p. 173; NICE CG113, §1.3.20.",
  "distractorNote": "المصدرين بيجاوبوا سؤالين مختلفين: استعمال موصوف في مرجع وتوصية علاجية.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من المهدئ في الهلع."
 },
 {
  "q": "During exposure, a patient says only a sedative prevented disaster. What should be explored?",
  "options": [
   "Whether sedation was strong enough to settle the fear before the next session.",
   "What the patient thinks prevented the feared outcome and what they learned.",
   "Whether exposure is effective only while subjective distress remains high.",
   "Whether taking a sedative establishes that no learning occurred in the session."
  ],
  "correct": 1,
  "level": "advanced",
  "principle": "وسيلة الأمان",
  "explanation": "اسأله بينسب النجاة لإيه. Abramowitz بيطرح إن أخذ المهدئ ممكن يخلي الشخص يستنتج إن الموقف ما زال خطرًا. ده تفسير محتمل لسلوك الأمان، مش دليل إن الدوا منع التعلم، ومش أمر وقف فجأة. المصدر: Abramowitz 2e, p. 45; Joint BZD Tapering Guideline 2025, Recs. 6–9.",
  "distractorNote": "اسأل المريض بينسب النجاة لإيه، من غير ما تعمم إن التعلّم اتمنع.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من وسيلة الأمان."
 },
 {
  "q": "How should the suggested initial benzodiazepine taper pace be interpreted?",
  "options": [
   "Use the usual maximum pace as the starting pace for all patients.",
   "Set the initial pace from an equivalent dose of another benzodiazepine.",
   "Distinguish the usual starting range from the typical upper limit.",
   "Continue the original schedule independently of emerging symptoms."
  ],
  "correct": 2,
  "level": "intermediate",
  "principle": "وتيرة السحب",
  "explanation": "افصل وتيرة الخفض عن فترة رصد أعراض الانسحاب. Maudsley والإرشاد المشترك بيعرضوا طريقتين بصيغ مختلفة؛ مقارنة الأرقام موجودة في «الجداول». المصدر: Maudsley 15e, pp. 467–469; Joint BZD Tapering Guideline 2025, Recs. 6–9.",
  "distractorNote": "اقتراح البداية غير الحد المعتاد؛ راجع الأعراض والاستجابة لكل خفض.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من وتيرة السحب."
 },
 {
  "q": "What is appropriate when significant symptoms appear after a benzodiazepine reduction?",
  "options": [
   "Shorten the interval so the planned end date stays the same.",
   "Use the original schedule to determine whether symptoms are relevant.",
   "Convert to another medicine using the same numerical dose.",
   "Assess the symptoms and consider slowing or pausing the taper."
  ],
  "correct": 3,
  "level": "foundation",
  "principle": "السحب عند ظهور أعراض",
  "explanation": "راجع أعراضه والوتيرة. الدليل يذكر احتمال التباطؤ أو الوقف المؤقت أو تصغير الخطوة، ومراجعة كل خفض. المصدر: Joint BZD Tapering Guideline 2025, Rec. 9 and Implementation Considerations.",
  "distractorNote": "الهدف المتابعة وتعديل الوتيرة، مش الالتزام بتاريخ أو تحويل تلقائي.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من السحب عند ظهور أعراض."
 },
 {
  "q": "Which target is shared by pregabalin and gabapentin?",
  "options": [
   "The alpha-2-delta subunit of voltage-gated calcium channels.",
   "The benzodiazepine binding site on GABA-A receptors.",
   "The beta-1 subunit of an adrenergic receptor complex.",
   "The active site of monoamine oxidase type A."
  ],
  "correct": 0,
  "level": "foundation",
  "principle": "الوحدة الفرعية",
  "explanation": "لأ. بيرتبطوا بالوحدة الفرعية alpha-2-delta في قنوات الكالسيوم المعتمدة على الجهد. المصدر: Stahl 8e, pp. 345, 675; Stahl Essential 5e, p. 397.",
  "distractorNote": "الوحدة الفرعية دي موقع مختلف عن جابا-أ وحاصرات بيتا ومثبطات أكسيداز أحادي الأمين.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من الوحدة الفرعية."
 },
 {
  "q": "When does NICE say to consider pregabalin for GAD?",
  "options": [
   "When the initial presentation is a single panic attack.",
   "When SSRIs and SNRIs cannot be tolerated.",
   "When the patient tolerates and responds to sertraline.",
   "When an SSRI dose has not yet been assessed for tolerability."
  ],
  "correct": 1,
  "level": "foundation",
  "principle": "مكان Pregabalin",
  "explanation": "لو الشخص لا يتحمل SSRIs أو SNRIs، مع مراجعة تاريخ سوء الاستخدام ومتابعة الاعتماد. المصدر: NICE CG113, §1.2.25.",
  "distractorNote": "عدم تحمّل الفئتين هو الشرط في توصية القلق العام.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من مكان Pregabalin."
 },
 {
  "q": "What safety concern matters when pregabalin is considered for someone taking an opioid?",
  "options": [
   "Lower opioid exposure due to faster hepatic metabolism.",
   "Reduced respiratory risk because the medicines have different targets.",
   "Additive sedation and an increased risk of respiratory depression.",
   "A reaction restricted to patients taking an enzyme inhibitor."
  ],
  "correct": 2,
  "level": "intermediate",
  "principle": "تثبيط التنفس",
  "explanation": "الأفيون أو مثبطات تانية ممكن تزود التهدئة وكبح التنفس؛ راجع المخاطر مع وظيفة الكلى، مش التفاعل الإنزيمي بس. المصدر: Stahl 8e, p. 677.",
  "distractorNote": "اختلاف الهدف الدوائي مش حماية من جمع التأثيرات المهدئة.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من تثبيط التنفس."
 },
 {
  "q": "Two references give different starting schedules for buspirone. How should they be reported?",
  "options": [
   "Combine the schedules into the average starting dose.",
   "Choose the higher schedule because it reaches the target sooner.",
   "Apply either schedule regardless of the product and source.",
   "State each schedule with its source and verify the relevant product."
  ],
  "correct": 3,
  "level": "intermediate",
  "principle": "جرعة Buspirone",
  "explanation": "سمّي النشرة أو المرجع والمستحضر. النشرة الأمريكية المذكورة تبدأ 7.5 mg مرتين يوميًا؛ ما تخلطهاش ببداية دليل آخر. المصدر: Buspirone US label, Dosage and Administration; Stahl 8e, p. 126.",
  "distractorNote": "الفرق يتعرض بمصدره وسياقه؛ ما يتسواش بمتوسط.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من جرعة Buspirone."
 },
 {
  "q": "Which medicines require a specific contraindication and switching check before buspirone?",
  "options": [
   "Monoamine oxidase inhibitors used to treat depression.",
   "Selective serotonin reuptake inhibitors as an entire class.",
   "Proton pump inhibitors used to treat reflux disease.",
   "Nonsteroidal anti-inflammatory drugs used for pain."
  ],
  "correct": 0,
  "level": "intermediate",
  "principle": "مانع Buspirone",
  "explanation": "اسأل عن مثبطات MAO وفترة الفصل؛ النشرة الأمريكية بتذكر خطر متلازمة السيروتونين أو ارتفاع الضغط. المصدر: Buspirone US label, Contraindications.",
  "distractorNote": "حكم النشرة هنا على مثبطات أكسيداز أحادي الأمين المذكورة؛ ما تعممش نفس المانع على فئات تانية.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من مانع Buspirone."
 },
 {
  "q": "Small trials detected no clear difference between propranolol and benzodiazepines for panic. What follows?",
  "options": [
   "The treatments can be assumed to have equivalent efficacy.",
   "Failure to detect a difference does not establish equivalence.",
   "The findings establish a standard propranolol dose for panic.",
   "The findings establish a larger benefit with propranolol."
  ],
  "correct": 1,
  "level": "advanced",
  "principle": "Propranolol والهلع",
  "explanation": "الدليل مش كفاية للاستخدام الروتيني، وعدم فرق دال مش إثبات للتكافؤ. المصدر: Steenen et al. 2016, Discussion; doi:10.1177/0269881115612236.",
  "distractorNote": "الدراسات الصغيرة ما أثبتتش تكافؤ أو تفوق أو جدول جرعة موحد.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "فرّق بين نتيجة غير دالة ودراسة مصممة لاختبار التكافؤ."
 },
 {
  "q": "What should be checked before considering propranolol in a patient with asthma?",
  "options": [
   "Whether the current pulse happens to be in range.",
   "Whether another beta blocker was tolerated once.",
   "Whether the product lists bronchial asthma as a contraindication.",
   "Whether the medicine is requested only for occasional use."
  ],
  "correct": 2,
  "level": "intermediate",
  "principle": "حاصر بيتا مع الربو",
  "explanation": "الربو القصبي من الموانع المدرجة في مرجع Propranolol، مش سبب لتجربة جرعة منزلية. المصدر: Stahl 8e, p. 683.",
  "distractorNote": "المانع يتقري من مرجع الدوا نفسه؛ النبض والاستخدام العرضي ما يلغوش المانع.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من حاصر بيتا مع الربو."
 },
 {
  "q": "Why does concomitant beta-blocker use matter when stopping clonidine?",
  "options": [
   "It reliably prevents the blood pressure rise after withdrawal.",
   "It makes blood pressure monitoring unnecessary during withdrawal.",
   "It makes the direction of change depend only on the clonidine dose.",
   "It can increase concern about rebound hypertension after clonidine withdrawal."
  ],
  "correct": 3,
  "level": "intermediate",
  "principle": "Clonidine ووقف العلاج",
  "explanation": "المرجع بينبّه إن الجمع ممكن يزود شدة الارتداد عند إيقاف Clonidine؛ راجع خطة تغيير الأدوية مع الطبيب. المصدر: Stahl 8e, p. 181.",
  "distractorNote": "راجع تداخل الوقف مع الدواين. وجود حاصر بيتا مش ضمان ضد الارتداد.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من Clonidine ووقف العلاج."
 },
 {
  "q": "What can a strong or moderate CYP3A4 inhibitor do to extended-release guanfacine exposure?",
  "options": [
   "Increase it by inhibiting guanfacine metabolism.",
   "Decrease it by inhibiting guanfacine metabolism.",
   "Increase hepatic clearance without changing exposure.",
   "Prevent the interaction with a CYP3A4 inducer."
  ],
  "correct": 0,
  "level": "foundation",
  "principle": "Guanfacine والتداخل",
  "explanation": "في Guanfacine ممتد المفعول، مثبطات CYP3A4 المتوسطة والقوية ممكن تزود التعرض للدوا؛ محفزات الإنزيم ممكن تقلله. راجع قوة التداخل والمستحضر قبل تفسير أي تغير. المصدر: Intuniv EU SmPC §§4.2, 4.5; Guanfacine ER US label §§2.7, 7.",
  "distractorNote": "الارتفاع مع المثبط القوي أو المتوسط يخص المستحضر المذكور في النشرة.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من Guanfacine والتداخل."
 },
 {
  "q": "What does NICE advise for GAD that remains difficult to treat in primary care?",
  "options": [
   "Add a sedating antipsychotic before reviewing prior treatment.",
   "Avoid offering an antipsychotic in primary care; assess the need for specialist review.",
   "Choose an antipsychotic by its insomnia effect before assessing impairment.",
   "Escalate the dose of the first drug before checking adherence or tolerability."
  ],
  "correct": 1,
  "level": "advanced",
  "principle": "القلق المقاوم",
  "explanation": "NICE لا توصي بمضاد ذهان في الرعاية الأولية للقلق العام. الحالات المعقدة تحتاج مراجعة اختصاصية للخطة السابقة والمخاطر. المصدر: NICE CG113, §§1.2.27, 1.2.38–1.2.42.",
  "distractorNote": "الرعاية الأولية غير التقييم التخصصي؛ راجع الاستجابة والالتزام والأمان.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من القلق المقاوم."
 },
 {
  "q": "New inner restlessness and inability to sit still follow aripiprazole initiation. What should be considered?",
  "options": [
   "That the original anxiety disorder has necessarily worsened.",
   "That symptoms represent recovery because the patient is more active.",
   "Akathisia as an adverse effect that may resemble anxiety.",
   "Loss of efficacy caused solely by the time of administration."
  ],
  "correct": 2,
  "level": "advanced",
  "principle": "أكاثيزيا",
  "explanation": "الأكاثيزيا أثر ممكن مع Aripiprazole. ما تعتبرش التململ تلقائيًا تدهور قلق يستدعي رفع الجرعة. المصدر: Stahl 8e, p. 57.",
  "distractorNote": "الأكاثيزيا محتملة، وتحتاج تمييز عن زيادة القلق بدل افتراض تشخيص واحد.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من أكاثيزيا."
 },
 {
  "q": "Which interaction pattern can alter aripiprazole exposure?",
  "options": [
   "Strong CYP2D6 inhibitors lower exposure; CYP3A4 inducers increase it.",
   "CYP3A4 inhibitors lower exposure; CYP2D6 inhibitors have no effect.",
   "Strong inhibitors and strong inducers both increase exposure.",
   "Strong CYP2D6 or CYP3A4 inhibitors can increase exposure; CYP3A4 inducers can lower it."
  ],
  "correct": 3,
  "level": "advanced",
  "principle": "التداخل مع Aripiprazole",
  "explanation": "بعض مثبطات CYP2D6 أو CYP3A4 ممكن ترفع مستوى Aripiprazole؛ المحفزات القوية لـCYP3A4 ممكن تقلله. المصدر: Stahl 8e, p. 59.",
  "distractorNote": "المثبطات والمحرضات اتجاههم مختلف؛ النشرة تفرق حسب الدوا والمستحضر.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من التداخل مع Aripiprazole."
 },
 {
  "q": "Which approach does Stahl describe when initiating sertraline for panic disorder?",
  "options": [
   "Start below the usual target and review after one week.",
   "Start at the usual target and never revisit the dose.",
   "Start at the maximum dose and reduce after one week.",
   "Use the starting schedule for OCD without reassessment."
  ],
  "correct": 0,
  "level": "foundation",
  "explanation": "25 mg/day ثم 50 mg/day بعد أسبوع؛ بعد كده راجع التحمل والاستجابة وجدول المرجع. المصدر: Stahl 8e, pp. 755–756.",
  "hint": "ابدأ من الهلع وتدرج Sertraline.",
  "principle": "الهلع وتدرج Sertraline",
  "distractorNote": "الحد الأقصى مش جرعة بدء، وتاريخ التدرج مش قاعدة للوسواس، والمتابعة جزء من قرار الرفع.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "What does the cited UK escitalopram label list as a contraindication?",
  "options": [
   "Mild renal impairment without known QT prolongation.",
   "Known QT prolongation or use of a QT-prolonging medicine.",
   "The need for a slower titration in an older adult.",
   "A prior trial stopped because of transient nausea."
  ],
  "correct": 1,
  "level": "foundation",
  "explanation": "إطالة QT المعروفة، أو الجمع مع دواء معروف بإطالة QT، من الموانع في النشرة البريطانية المستخدمة هنا. المصدر: Escitalopram SmPC, §§4.3–4.5.",
  "hint": "ابدأ من Escitalopram وQT.",
  "principle": "Escitalopram وQT",
  "distractorNote": "الإطالة المعروفة والجمع المذكور مختلفين عن التدرج أو متابعة التحمل.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "Why does a history of withdrawal symptoms matter when discussing paroxetine?",
  "options": [
   "It shows that discontinuation symptoms occur only during initiation.",
   "It makes the previous taper irrelevant if the new dose is lower.",
   "Its tendency to cause withdrawal symptoms is part of treatment choice.",
   "It means any SSRI can be stopped on the same schedule."
  ],
  "correct": 2,
  "level": "intermediate",
  "explanation": "NICE بتنبه لميله لأعراض الانقطاع؛ ناقش الإيقاف التدريجي والتجارب السابقة. المصدر: NICE CG113, §§1.2.24, 1.3.28–1.3.30.",
  "hint": "ابدأ من Paroxetine والانقطاع.",
  "principle": "Paroxetine والانقطاع",
  "distractorNote": "راجع أعراض الانقطاع كجزء من الاختيار وخطة الإيقاف.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "What can happen to theophylline exposure when fluvoxamine is added?",
  "options": [
   "It may fall because fluvoxamine induces CYP1A2.",
   "It is unaffected because the medicines have different indications.",
   "It falls only if the patient also takes a QT-prolonging drug.",
   "It may rise because fluvoxamine inhibits CYP1A2-mediated clearance."
  ],
  "correct": 3,
  "level": "advanced",
  "explanation": "Fluvoxamine ممكن يقلل تصفية Theophylline عن طريق CYP1A2 ويرفع مستواه. المصدر: Stahl 8e, p. 342.",
  "hint": "ابدأ من Fluvoxamine وCYP1A2.",
  "principle": "Fluvoxamine وCYP1A2",
  "distractorNote": "تثبيط التصفية ممكن يزود التعرض، مش يسرّع الطرح.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "Which factor makes a usual duloxetine dose unsuitable for direct transfer?",
  "options": [
   "Hepatic impairment, because the reference restricts use in this setting.",
   "A similar drug name, because it establishes equivalent dosing.",
   "A prior anxiety diagnosis, because it establishes normal clearance.",
   "A normal blood pressure, because it rules out formulation differences."
  ],
  "correct": 0,
  "level": "advanced",
  "principle": "Duloxetine والكبد",
  "explanation": "لأ؛ دليل Stahl بيذكر عدم استخدامه في القصور الكبدي، وبيفصل القصور الكلوي الشديد كمان. المصدر: Stahl 8e, p. 281.",
  "distractorNote": "المرجع يفصل منع الاستخدام في قصور الكبد عن بنود الكلى والمستحضر.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة.",
  "hint": "ابدأ من Duloxetine والكبد."
 },
 {
  "q": "Which parameter should be checked before and during treatment with venlafaxine?",
  "options": [
   "Blood pressure only after the medicine is stopped.",
   "Blood pressure before treatment and during follow-up.",
   "Blood pressure only after the maximum dose is reached.",
   "Blood pressure only if the patient reports palpitations."
  ],
  "correct": 1,
  "level": "intermediate",
  "explanation": "الضغط؛ المرجع بينصح بضبطه قبل البداية ومتابعته أثناء العلاج. المصدر: Stahl 8e, pp. 875–876.",
  "hint": "ابدأ من Venlafaxine والضغط.",
  "principle": "Venlafaxine والضغط",
  "distractorNote": "المتابعة مش مرتبطة بوصول السقف أو ظهور شكوى.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "What does NICE prefer initially for adults with social anxiety disorder?",
  "options": [
   "A sedative before each social encounter.",
   "A beta blocker as routine treatment for the disorder.",
   "Individual CBT specifically designed for social anxiety.",
   "An antipsychotic added at the first appointment."
  ],
  "correct": 2,
  "level": "foundation",
  "explanation": "العلاج المعرفي السلوكي الفردي المخصص؛ لو الشخص اختار الدوا بعد مناقشة البدائل تُراجع خيارات SSRI المذكورة. المصدر: NICE CG159, §§1.3.2–1.3.6.",
  "hint": "ابدأ من القلق الاجتماعي.",
  "principle": "القلق الاجتماعي",
  "distractorNote": "العلاج المعرفي السلوكي المطلوب فردي ومخصص، مش جرعة أداء أو تدعيم افتراضي.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "How does functional impairment inform initial OCD treatment in NICE?",
  "options": [
   "Impairment determines the SSRI dose without affecting the type of treatment.",
   "Mild impairment and severe impairment always receive the same intervention.",
   "Impairment affects follow-up timing but not the choice of treatment.",
   "More severe impairment can change the offer from ERP-based CBT to combined treatment."
  ],
  "correct": 3,
  "level": "advanced",
  "explanation": "الدليل بيفصل الشدة: من تدخل نفسي يتضمن التعرض ومنع الاستجابة، إلى الاختيار بينه وبين SSRI، إلى الجمع عند التأثير الشديد. المصدر: NICE CG31, §§1.5.1.1–1.5.1.4.",
  "hint": "ابدأ من الوسواس والوظيفة.",
  "principle": "الوسواس والوظيفة",
  "distractorNote": "الدليل بيربط أثر الوسواس على الحياة بنوع التدخل، مش رقم الجرعة بس.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "What drug option does NICE say to consider if an adult with PTSD prefers medication?",
  "options": [
   "Venlafaxine or an SSRI such as sertraline, with regular review.",
   "A benzodiazepine before assessing the symptoms and treatment preference.",
   "A sedative antidepressant for everyone exposed to a trauma.",
   "An antipsychotic before a review of prior treatment or comorbidity."
  ],
  "correct": 0,
  "level": "advanced",
  "explanation": "يمكن النظر في Venlafaxine أو SSRI زي Sertraline، مع مراجعة العلاج بانتظام؛ ده مش توصية وقائية لكل من اتعرض لصدمة. المصدر: NICE NG116, §§1.6.24–1.6.25.",
  "hint": "ابدأ من كرب ما بعد الصدمة.",
  "principle": "كرب ما بعد الصدمة",
  "distractorNote": "التوصية لاختيار المريض المصاب، مش للوقاية بعد أي تعرض للصدمة.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "What should be reviewed when prazosin is added to another blood-pressure-lowering medicine?",
  "options": [
   "Whether combined treatment is expected to raise standing pressure.",
   "Whether additive blood pressure lowering may cause postural symptoms.",
   "Whether loss of efficacy can be predicted from the tablet colour.",
   "Whether the interaction is limited to monoamine oxidase inhibitors."
  ],
  "correct": 1,
  "level": "advanced",
  "explanation": "راجع احتمال جمع التأثيرات وهبوط الضغط، خصوصًا مع حاصرات بيتا أو alpha-1 أو مثبطات PDE-5. المصدر: Stahl 8e, p. 672.",
  "hint": "ابدأ من Prazosin والهبوط.",
  "principle": "Prazosin والهبوط",
  "distractorNote": "راجع احتمال جمع أثر خفض الضغط والدوخة عند الوقوف.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "Why is sedation with hydroxyzine insufficient to recommend it for panic disorder?",
  "options": [
   "Sedation predicts long-term prevention only at a higher dose.",
   "Sedation can substitute for assessing panic frequency and avoidance.",
   "Sedation is not evidence of efficacy; NICE advises against sedating antihistamines for panic disorder.",
   "Sedation changes the diagnosis from panic disorder to generalised anxiety disorder."
  ],
  "correct": 2,
  "level": "advanced",
  "explanation": "لأ؛ NICE لا توصي بمضادات الهيستامين المهدئة لعلاج اضطراب الهلع. المصدر: NICE CG113, §1.3.21.",
  "hint": "ابدأ من Hydroxyzine والهلع.",
  "principle": "Hydroxyzine والهلع",
  "distractorNote": "التهدئة أثر ومش دليل علاج الاضطراب؛ NICE لها توصية منفصلة.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 },
 {
  "q": "Better sleep follows mirtazapine. Does it establish prevention of SSRI activation?",
  "options": [
   "Yes, sleep improvement establishes the prevention of activation.",
   "Yes, sedation measures protection independently of other symptoms.",
   "Yes, sleep is sufficient to judge the risk of every early adverse effect.",
   "No, better sleep does not establish prevention of activation."
  ],
  "correct": 3,
  "level": "advanced",
  "explanation": "لأ؛ التهدئة أثر معروف، وتحسن النوم مش قياس لوقاية من التنشيط. المصدر: Stahl 8e, pp. 526–527; Hieronymus et al. 2024, doi:10.1016/j.eclinm.2024.102904.",
  "hint": "ابدأ من Mirtazapine وآثار البداية.",
  "principle": "Mirtazapine وآثار البداية",
  "distractorNote": "تحسن النوم مش دراسة مستقلة بتختبر منع أثر جانبي من دوا تاني.",
  "pearl": "اتأكد إن السؤال اللي المصدر بيجاوب عليه هو فعلاً سؤال الحالة."
 }
];

/* ===================== STATE & STORAGE ===================== */
const KEY = "arsenal_anxiety";
const __memStore = {};
function safeLSGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return Object.prototype.hasOwnProperty.call(__memStore, k) ? __memStore[k] : null; } }
function safeLSSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { __memStore[k] = String(v); } }

// aliases so the house engine functions work unchanged on this lesson's data
const curriculumData = CURRICULUM;
const flashcardsMasterData = FLASHCARDS;

const VALID_THEMES = ['arsenal', 'sedative', 'gabaviolet', 'maudsley'];
const QZ_LV = { foundation: '🌱 تأسيسي', intermediate: '🌿 متوسط', advanced: '🌳 متقدم' };

let bookmarks = JSON.parse(safeLSGet(KEY + "_bookmarks") || "[]");
let completedMicroIds = JSON.parse(safeLSGet(KEY + "_completed") || "[]");
let quizAnswers = {};
let currentFontSize = 16;

let qzLevel = "foundation", qzOrder = [], qzIdx = 0, qzScore = 0, qzMisses = [];
const qzEl = id => document.getElementById(id);
const qzEsc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function qzChip(html) { return String(html || "").replace(/<span class="en-term">/g, '<span class="en-term">'); }
function qzPaintSwitch() {
  const w = qzEl("qz-lvlswitch");
  if (!w) return;
  w.innerHTML = Object.keys(QZ_LV).map(lv => {
    const n = QZ_BANK.filter(q => q.level === lv).length;
    return '<button type="button" class="qz-lvlbtn' + (lv === qzLevel ? " active" : "") + '" onclick="startLessonQuiz(\'' + lv + '\')">' + QZ_LV[lv] + ' <small>(' + n + ')</small></button>';
  }).join("");
}

let fcStatusMap = JSON.parse(safeLSGet(KEY + "_fcstatus") || "{}");
let fcDeck = [...flashcardsMasterData];
let fcIndex = 0;
let fcDifficultOnly = false;

const HL_STORAGE_KEY = KEY + "_highlights_v1";
const HL_COLORS = ["yellow", "green", "red", "purple"];
const COLOR_LABELS = { yellow: "أساسي", green: "دواء/جرعة", red: "تحذير/فخ", purple: "لؤلؤة" };
let savedHighlights = [];
try { savedHighlights = JSON.parse(safeLSGet(HL_STORAGE_KEY) || "[]") || []; } catch (e) { savedHighlights = []; }
let activeMarkerColor = "yellow";
let isEraserMode = false;
let activeHlFilter = "all";
let selectedHlId = null;
let clearAllPending = false;

function escHtml(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function toggleMicroCard(id) {
      const el = document.getElementById("card-" + id);
      if (el) el.classList.toggle("open");
    }

function toggleAllMicro(openState) {
      document.querySelectorAll(".micro-card").forEach(c => {
        if (openState) c.classList.add("open");
        else c.classList.remove("open");
      });
    }

function switchSubtab(microId, subKey, btn) {
      const card = document.getElementById("card-" + microId);
      card.querySelectorAll(".subtab-btn").forEach(b => b.classList.remove("active"));
      card.querySelectorAll(".subtab-content").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`sub-${microId}-${subKey}`).classList.add("active");
    }

function toggleMicroComplete(id, evt) {
      if (evt) evt.stopPropagation();
      const idx = completedMicroIds.indexOf(id);
      if (idx === -1) completedMicroIds.push(id);
      else completedMicroIds.splice(idx, 1);
      try { localStorage.setItem("arsenal_anxiety_completed", JSON.stringify(completedMicroIds)); } catch (e) {}
      const card = document.getElementById("card-" + id);
      if (card) card.classList.toggle("completed-card", completedMicroIds.includes(id));
      updateProgressUI();
    }

function jumpToMicroSection(id) {
      const card = document.getElementById("card-" + id);
      if (!card) {
        renderCurriculum("all", "");
      }
      setTimeout(() => {
        const target = document.getElementById("card-" + id);
        if (target) {
          target.classList.add("open");
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
    }

function updateProgressUI() {
      const total = curriculumData.length || 11;
      const done = completedMicroIds.length;
      const pct = Math.round((done / total) * 100);
      const badge = document.getElementById("progress-count-badge");
      const fill = document.getElementById("progress-bar-fill");
      if (badge) badge.innerHTML = `<bdi dir="ltr">${done} / ${total}</bdi> وحدة <bdi dir="ltr">(${pct}%)</bdi>`;
      if (fill) fill.style.width = `${pct}%`;
      if (typeof renderLessonRoadmap === "function") renderLessonRoadmap();
    }

function toggleBookmark(id) {
      const idx = bookmarks.indexOf(id);
      if (idx === -1) bookmarks.push(id);
      else bookmarks.splice(idx, 1);
      safeLSSet("arsenal_anxiety_bookmarks", JSON.stringify(bookmarks));
      updateBookmarkUI();
      renderCurriculum("all", document.getElementById("globalSearch").value);
    }

function updateBookmarkUI() {
      const bEl = document.getElementById("bookmarkCount");
      if (bEl) bEl.innerText = bookmarks.length + (savedHighlights ? savedHighlights.length : 0);
      const list = document.getElementById("bookmarkedItemsList");
      if (!list) return;
      if (bookmarks.length === 0) {
        list.innerHTML = `<p style="color:var(--text-muted); font-size:0.9rem;">لم تقم بحفظ أي وحدات بعد. اضغط على زر (☆ حفظ) بجانب أي وحدة لإضافتها هنا.</p>`;
        return;
      }

      list.innerHTML = bookmarks.map(bId => {
        const mItem = curriculumData.find(m => m.id === bId);
        if (!mItem) return "";
        return `
          <div class="callout" style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <strong>${mItem.code}: ${mItem.title}</strong>
              <div style="font-size:0.81rem; color:var(--text-muted);">${mItem.subtitle}</div>
            </div>
            <button class="btn-outline" onclick="toggleBookmark('${bId}')">إزالة</button>
          </div>
        `;
      }).join("");
    }

function savePersonalNotes(val) {
      safeLSSet("arsenal_anxiety_notes", val);
      document.getElementById("notesSavedStatus").innerText = "✅ تم حفظ ملاحظاتك تلقائياً (" + new Date().toLocaleTimeString('ar-EG') + ")";
    }

function setTheme(themeName, btn) {
      if (VALID_THEMES.indexOf(themeName) === -1) themeName = 'arsenal';
      document.documentElement.setAttribute("data-theme", themeName);
      try { localStorage.setItem("arsenal_anxiety_theme", themeName); } catch (e) {}
      VALID_THEMES.forEach(t => {
        const b = document.getElementById("theme-btn-" + t);
        if (b) b.classList.toggle("active", t === themeName);
      });
      if (btn) btn.classList.add("active");
    }

function setDarkMode(isDark) {
      const mode = isDark ? "dark" : "light";
      document.documentElement.setAttribute("data-mode", mode);
      try { localStorage.setItem("arsenal_anxiety_mode", mode); } catch (e) {}
      const btn = document.getElementById("mode-toggle-btn");
      if (btn) {
        btn.classList.toggle("dark-active", isDark);
        btn.innerHTML = isDark ? "☀️ الوضع الليلي: مفعل 🌙" : "🌙 الوضع الليلي: إيقاف";
      }
    }

function toggleDarkMode() {
      const currentMode = document.documentElement.getAttribute("data-mode") || "light";
      setDarkMode(currentMode !== "dark");
    }

function setFontProfile(fontName, btn) {
      document.documentElement.setAttribute("data-font", fontName);
      try { localStorage.setItem("arsenal_anxiety_font", fontName); } catch (e) {}
      ["font-cairo", "font-tahoma", "font-segoe"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove("active");
      });
      if (btn) btn.classList.add("active");
    }

function changeFontSize(delta) {
      if (delta === 0) currentFontSize = 16;
      else currentFontSize = Math.min(22, Math.max(13, currentFontSize + delta));
      document.documentElement.style.setProperty("--font-size-base", currentFontSize + "px");
    }

function toggleEnMode() {
      const on = document.body.classList.toggle("en-mode");
      try { localStorage.setItem("arsenal_anxiety_enmode", on ? "1" : "0"); } catch (e) {}
    }

function switchTab(tabId, btn) {
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      document.querySelectorAll(".nav-tab").forEach(b => b.classList.remove("active"));
      const target = document.getElementById(tabId);
      if (target) target.classList.add("active");
      if (btn) btn.classList.add("active");
    }

function showToast(msg) {
      let c = document.getElementById("mk-toast-container");
      if (!c) {
        c = document.createElement("div");
        c.id = "mk-toast-container";
        c.className = "mk-toast-container no-print";
        c.setAttribute("aria-live", "polite");
        document.body.appendChild(c);
      }
      const el = document.createElement("div");
      el.className = "mk-toast";
      el.textContent = msg;
      c.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 2800);
    }

function goTab(tabId) {
      const btn = document.querySelector('.nav-tab[onclick*="' + tabId + '"]');
      switchTab(tabId, btn);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

function qzChip(s) {
      const e = qzEsc(s);
      if (!/[\u0600-\u06FF]/.test(s)) return '<span class="qz-ltr">' + e + "</span>";
      return e.split(/(&(?:amp|lt|gt);)/g).map((p, i) => i % 2 ? p : p.replace(/[A-Za-z0-9α-ωΑ-Ω][A-Za-z0-9α-ωΑ-Ω+.\/%()\-]*(?: (?:&|and )?[A-Z][A-Za-z0-9\-]*)*/g, m => { if (!/[A-Za-z]/.test(m)) return m; const t = m.match(/[.,()\-]+$/); const tail = t ? t[0] : ""; let core = tail ? m.slice(0, -tail.length) : m; let open = ""; if (core.indexOf("(") > -1 && core.indexOf(")") === -1) { const k = core.indexOf("("); open = core.slice(k); core = core.slice(0, k); } return core ? '<span class="en-term">' + core + "</span>" + open + tail : m; })).join("");
    }

function qzPaintSwitch() { document.querySelectorAll("#qz-lvlswitch .qz-lvlbtn").forEach(b => b.classList.toggle("active", b.dataset.lv === qzLevel)); }

function startLessonQuiz(lv) {
      if (lv) qzLevel = lv;
      qzOrder = QZ_BANK.map((q, i) => i).filter(i => QZ_BANK[i].level === qzLevel);
      qzIdx = 0; qzScore = 0; qzMisses = [];
      qzPaintSwitch();
      qzEl("qz-start").style.display = "none"; qzEl("qz-result").style.display = "none"; qzEl("qz-quiz").style.display = "block";
      qzRender();
    }

function qzRender() {
      const q = QZ_BANK[qzOrder[qzIdx]];
      qzEl("qz-qcount").textContent = "السؤال " + (qzIdx + 1) + " من " + qzOrder.length;
      qzEl("qz-pfill").style.width = (qzIdx / qzOrder.length * 100) + "%";
      qzEl("qz-scorechip").innerHTML = "✅ " + qzScore + " <small>/ " + qzIdx + "</small>";
      qzEl("qz-ptag").textContent = "";
      qzEl("qz-qtext").lang="en"; qzEl("qz-qtext").dir="ltr"; qzEl("qz-qtext").textContent = (qzIdx + 1) + ". " + String(q.q).replace(/^Q\d+[\.\)]\s*/,"");
      const box = qzEl("qz-opts"); box.innerHTML = "";
      q.options.forEach((op, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "qz-opt"; b.dir="ltr"; b.lang="en"; b.textContent = String.fromCharCode(65 + i) + ". " + op;
        b.addEventListener("click", () => qzAnswer(i));
        box.appendChild(b);
      });
      qzEl("qz-after").innerHTML = ""; qzEl("qz-nextrow").style.display = "none";
      qzEl("qz-hintBox").style.display = "none"; qzEl("qz-hintBtn").disabled = false;
    }

function qzAnswer(i) {
      const scrollBefore = [scrollX,scrollY];
      const q = QZ_BANK[qzOrder[qzIdx]];
      if (qzEl("qz-opts").querySelector(".qz-opt:disabled")) return;
      const ok = i === q.correct;
      if (ok) qzScore++; else qzMisses.push({ n: qzIdx + 1, q: q, picked: i });
      qzEl("qz-opts").querySelectorAll(".qz-opt").forEach((b, j) => {
        b.disabled = true;
        if (j === q.correct) { b.classList.add("correct"); b.insertAdjacentHTML("beforeend", '<span class="mark">✔</span>'); }
        else if (j === i) { b.classList.add("wrong"); b.insertAdjacentHTML("beforeend", '<span class="mark">✘</span>'); }
      });
      qzEl("qz-scorechip").innerHTML = "✅ " + qzScore + " <small>/ " + (qzIdx + 1) + "</small>";
      const v = document.createElement("div");
      v.className = "qz-verdict " + (ok ? "ok" : "no");
      v.textContent = ok ? "✅ إجابة صحيحة — أحسنت" : "❌ إجابة غير صحيحة — الصح هو الاختيار " + String.fromCharCode(65 + q.correct);
      const f = document.createElement("div"); f.className = "qz-fbk";
      const split = q.explanation.lastIndexOf("المصدر:");
      const exp = split<0?q.explanation:q.explanation.slice(0,split).trim();
      const loc = split<0?"":q.explanation.slice(split+7).trim();
      f.innerHTML = '<div class="box qwhy"><h4>💡 ليه الإجابة الصحيحة صح؟</h4>' + qzChip(exp) + "</div>" +
        '<div class="box qdis"><h4>🚫 ليه باقي الاختيارات غلط؟</h4>' + qzChip(q.distractorNote) + "</div>" +
        '<div class="box qpearl"><h4>🦪 لؤلؤة إكلينيكية</h4>' + qzChip(q.pearl) + '</div>' + (loc ? '<small class="l02-src qz-ref" dir="ltr">'+qzEsc(loc)+'</small>' : '');
      qzEl("qz-after").appendChild(v); qzEl("qz-after").appendChild(f);
      qzEl("qz-nextBtn").textContent = (qzIdx + 1 === qzOrder.length) ? "🏁 عرض النتيجة" : "السؤال التالي ⬅";
      qzEl("qz-nextrow").style.display = "block";
      window.scrollTo({left:scrollBefore[0],top:scrollBefore[1],behavior:"instant"});
    }

function qzShowResult() {
      qzEl("qz-quiz").style.display = "none";
      const total = qzOrder.length, pct = Math.round(qzScore / total * 100);
      let g, msg;
      if (pct >= 90) { g = "g1"; msg = "ممتاز — مستوى مشرّف فعلاً. الدرس ده اتملك."; }
      else if (pct >= 75) { g = "g2"; msg = "كويس جدًا — راجع الأغلاط تحت وهتقفلها."; }
      else if (pct >= 50) { g = "g3"; msg = "نص الطريق — راجع المراجعة تحت وأعد الكويز."; }
      else { g = "g4"; msg = "محتاج جولة تانية على الدرس — ابدأ بالمراجعة تحت بتركيز."; }
      let h = '<div class="qz-result"><div class="qz-ring"><b>' + pct + '%</b><span>' + qzScore + " / " + total + "</span></div>" +
        "<h3>انتهى الكويز 🎯 — مستوى " + QZ_LV[qzLevel] + '</h3><span class="qz-grade ' + g + '">' + msg + "</span>";
      if (!qzMisses.length) h += '<div class="qz-review"><div class="qz-allgood">🏆 كامل ومكمل — مفيش ولا غلطة.</div></div>';
      else {
        h += '<div class="qz-review"><h3>🔁 مراجعة الأسئلة اللي غلطت فيها (' + qzMisses.length + ")</h3>";
        qzMisses.forEach(m => {
          h += '<div class="qz-miss"><div class="mq">' + m.n + ". " + qzEsc(m.q.q) + "</div>" +
            '<div class="row yours"><b>إجابتك:</b> ' + qzEsc(m.q.options[m.picked]) + "</div>" +
            '<div class="row right"><b>الصح:</b> ' + qzEsc(m.q.options[m.q.correct]) + "</div>" +
            '<div class="why">' + qzChip(m.q.explanation) + '</div><div class="pearl2">🦪 ' + qzChip(m.q.pearl) + "</div></div>";
        });
        h += "</div>";
      }
      h += '<div class="qz-btnrow"><button type="button" class="btn-primary" id="qz-againBtn">🔄 إعادة الكويز</button> <button type="button" class="btn-outline" id="qz-homeBtn">🏠 تغيير المستوى</button></div></div>';
      const r = qzEl("qz-result"); r.innerHTML = h; r.style.display = "block";
      qzEl("qz-againBtn").addEventListener("click", () => startLessonQuiz());
      qzEl("qz-homeBtn").addEventListener("click", () => { r.style.display = "none"; qzEl("qz-start").style.display = "block"; });
    }

function initFlashcardsUI() {
      const catSel = document.getElementById("fcCatFilter");
      if (catSel && catSel.options.length <= 1) {
        const cats = [...new Set(flashcardsMasterData.map(c => c.cat))];
        cats.forEach(c => {
          const cnt = flashcardsMasterData.filter(x => x.cat === c).length;
          const opt = document.createElement("option");
          opt.value = c;
          opt.textContent = `${c} (${cnt})`;
          catSel.appendChild(opt);
        });
      }
      applyFlashcardFilters();
    }

function applyFlashcardFilters() {
      const cat = document.getElementById("fcCatFilter")?.value || "all";
      const diff = document.getElementById("fcDiffFilter")?.value || "all";
      fcDeck = flashcardsMasterData.filter(c => {
        if (cat !== "all" && c.cat !== cat) return false;
        if (diff !== "all" && c.diff !== diff) return false;
        if (fcDifficultOnly && fcStatusMap[c.id] !== "review") return false;
        return true;
      });
      fcIndex = 0;
      renderCurrentFlashcard();
    }

function toggleDifficultReviewMode() {
      fcDifficultOnly = !fcDifficultOnly;
      const btn = document.getElementById("fcDifficultModeBtn");
      if (btn) btn.classList.toggle("active", fcDifficultOnly);
      applyFlashcardFilters();
    }

function shuffleFlashcards() {
      for (let i = fcDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fcDeck[i], fcDeck[j]] = [fcDeck[j], fcDeck[i]];
      }
      fcIndex = 0;
      renderCurrentFlashcard();
      showToast("تم خلط البطاقات عشوائياً 🔀");
    }

function flipFlashcard() {
      const el = document.getElementById("fcCard3D");
      if (el) el.classList.toggle("is-flipped");
    }

function nextFlashcard() {
      if (!fcDeck.length) return;
      fcIndex = (fcIndex + 1) % fcDeck.length;
      renderCurrentFlashcard();
    }

function prevFlashcard() {
      if (!fcDeck.length) return;
      fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
      renderCurrentFlashcard();
    }

function markFlashcardStatus(status) {
      if (!fcDeck.length) return;
      const card = fcDeck[fcIndex];
      fcStatusMap[card.id] = status;
      try { localStorage.setItem("arsenal_anxiety_fc_status", JSON.stringify(fcStatusMap)); } catch (e) {}
      updateFlashcardStats();
      showToast(status === "known" ? "تم تمييز البطاقة كـ متقنة ✅" : "تمت إضافة البطاقة لقائمة المراجعة 🔥");
      if (fcDifficultOnly && status === "known") {
        applyFlashcardFilters();
      } else {
        renderCurrentFlashcard();
      }
    }

function updateFlashcardStats() {
      const known = Object.values(fcStatusMap).filter(v => v === "known").length;
      const review = Object.values(fcStatusMap).filter(v => v === "review").length;
      const elK = document.getElementById("fcKnownStat");
      const elR = document.getElementById("fcReviewStat");
      const elI = document.getElementById("fcDiffCountInline");
      if (elK) elK.textContent = String(known);
      if (elR) elR.textContent = String(review);
      if (elI) elI.textContent = String(review);
    }

function fcSplitPearl(html) {
      const k = "<br><strong>💎 Clinical Pearl:</strong>";
      const i = html.indexOf(k);
      if (i < 0) return html;
      return html.slice(0, i) + '<div class="pearl-box"><div class="pearl-box-title">💎 Clinical Pearl</div><div>' + html.slice(i + k.length).trim() + '</div></div>';
    }

function renderCurrentFlashcard() {
      updateFlashcardStats();
      const card3d = document.getElementById("fcCard3D");
      const front = document.getElementById("fcFrontFace");
      const back = document.getElementById("fcBackFace");
      const counter = document.getElementById("fcCounterBadge");
      const bar = document.getElementById("fcProgressBarFill");
      const pctEl = document.getElementById("fcProgressPct");

      if (card3d) card3d.classList.remove("is-flipped");

      if (!fcDeck.length) {
        if (counter) counter.textContent = "0 / 0";
        if (bar) bar.style.width = "0%";
        if (pctEl) pctEl.textContent = "0%";
        if (front) front.innerHTML = `<div style="margin:auto; text-align:center; color:var(--text-muted);">مفيش بطاقات في الفلتر دهً. جرّب إيقاف وضع «الصعبة فقط» أو تغيير المحور.</div>`;
        if (back) back.innerHTML = front ? front.innerHTML : "";
        return;
      }

      const c = fcDeck[fcIndex];
      const st = fcStatusMap[c.id];
      const stBadge = st === "known" ? `<span class="tag tag-success">✅ متقنة</span>` : (st === "review" ? `<span class="tag tag-danger">🔥 تحتاج مراجعة</span>` : `<span class="tag tag-blue">جديدة</span>`);
      const diffCls = c.diff === "Advanced" ? "tag-danger" : (c.diff === "Intermediate" ? "tag-warn" : "tag-teal");

      if (counter) counter.textContent = `${fcIndex + 1} / ${fcDeck.length}`;
      const pct = Math.round(((fcIndex + 1) / fcDeck.length) * 100);
      if (bar) bar.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${pct}%`;

      if (front) {
        front.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
            <span class="tag tag-purple">${c.cat}</span>
            <div style="display:flex; gap:6px; align-items:center;">
              <span class="tag ${diffCls}">${c.diff}</span>
              ${stBadge}
            </div>
          </div>
          <div class="fc-question-txt">${c.front}</div>
          <div style="font-size:0.78rem; color:var(--text-muted); text-align:center; margin-top:12px;">👆 اضغط على البطاقة أو زر «اقلب البطاقة» لإظهار الإجابة النموذجية</div>
        `;
      }
      if (back) {
        back.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
            <span class="tag tag-success">💡 الإجابة النموذجية المركزة</span>
            <span class="tag tag-purple">${c.cat}</span>
          </div>
          <div class="fc-answer-txt">${fcSplitPearl(c.back)}</div>
          <div style="font-size:0.78rem; color:var(--text-muted); text-align:center; margin-top:12px;">🔄 اضغط للعودة للسؤال أو قيّم إتقانك أدناه</div>
        `;
      }
    }

function getMarkableTextNodes(root) {
      const nodes = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
          if (!n.nodeValue) return NodeFilter.FILTER_REJECT;
          const p = n.parentElement;
          if (!p || p.closest("script, style, textarea, input, select, button, svg, .micro-header, .progress-strip, [data-no-mark], .marker-studio-bar, #marker-floating-popup")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      let n;
      while ((n = walker.nextNode())) nodes.push(n);
      return nodes;
    }

function findClosestContextInfo(node) {
      const el = node.nodeType === 1 ? node : node.parentElement;
      if (!el) return { tabId: "tab-curriculum", sectionTitle: "ملاحظة مظللة" };
      const tabPanel = el.closest(".tab-panel");
      const tabId = tabPanel ? tabPanel.id : "tab-curriculum";
      const acc = el.closest(".micro-card");
      if (acc) {
        const t = acc.querySelector(".card-title")?.textContent?.trim();
        if (t) return { tabId, sectionTitle: t };
      }
      const card = el.closest(".card");
      if (card) {
        const h = card.querySelector(".card-title, h3, h4")?.textContent?.trim();
        if (h) return { tabId, sectionTitle: h.slice(0, 70) };
      }
      return { tabId, sectionTitle: "ملاحظة مظللة" };
    }

function wrapSegment(node, s, e, color, hlId) {
      const rng = document.createRange();
      rng.setStart(node, s);
      rng.setEnd(node, e);
      const mark = document.createElement("mark");
      mark.className = `user-hl hl-${color}`;
      mark.setAttribute("data-hl-id", hlId);
      mark.setAttribute("data-hl-color", color);
      mark.setAttribute("title", "انقر لتحديد هذا التظليل (تغيير لونه أو إظهار خيار مسحه بأمان)");
      rng.surroundContents(mark);
    }

function unwrapMark(mk) {
      const parent = mk.parentNode;
      if (!parent) return;
      while (mk.firstChild) parent.insertBefore(mk.firstChild, mk);
      parent.removeChild(mk);
      parent.normalize();
    }

function clearSelectedHighlightTarget() {
      selectedHlId = null;
      document.querySelectorAll("mark.user-hl.hl-active-target").forEach(m => m.classList.remove("hl-active-target"));
      const delBtn = document.getElementById("btn-popup-delete-hl");
      if (delBtn) delBtn.style.display = "none";
      const lbl = document.getElementById("marker-popup-label");
      if (lbl) lbl.textContent = "🖍️ ظلل التحديد:";
    }

function selectExistingHighlight(hlId) {
      if (!hlId) return;
      clearSelectedHighlightTarget();
      selectedHlId = hlId;
      const marks = Array.from(document.querySelectorAll(`mark.user-hl[data-hl-id="${hlId}"]`));
      if (marks.length === 0) return;
      marks.forEach(m => m.classList.add("hl-active-target"));

      const fullTxt = marks.map(m => m.textContent).join("").trim().slice(0, 32);
      const lbl = document.getElementById("marker-popup-label");
      if (lbl) lbl.textContent = `🖍️ التظليل المحدد («${fullTxt}${fullTxt.length >= 32 ? '...' : ''}»): غير اللون أو امسحه:`;

      const delBtn = document.getElementById("btn-popup-delete-hl");
      if (delBtn) delBtn.style.display = "inline-flex";

      const popup = document.getElementById("marker-floating-popup");
      if (popup) {
        popup.style.display = "flex";
        const rect = marks[0].getBoundingClientRect();
        if (rect.bottom > window.innerHeight - 95) popup.classList.add("flip-top");
        else popup.classList.remove("flip-top");
      }
    }

function recolorExistingHighlight(hlId, newColor) {
      const marks = Array.from(document.querySelectorAll(`mark.user-hl[data-hl-id="${hlId}"]`));
      if (marks.length === 0) return;
      marks.forEach(m => {
        HL_COLORS.forEach(c => m.classList.remove("hl-" + c));
        m.classList.add("hl-" + newColor);
        m.setAttribute("data-hl-color", newColor);
      });
      const item = savedHighlights.find(h => h.id === hlId);
      if (item) {
        item.color = newColor;
        item.colorLabel = COLOR_LABELS[newColor] || COLOR_LABELS.yellow;
      }
      saveHighlightsState();
      clearSelectedHighlightTarget();
      hideFloatingPopup();
      showToast(`تم تغيير لون التظليل إلى (${COLOR_LABELS[newColor]}) 🎨`);
    }

function applyHighlightToSelection(color) {
      const sel = window.getSelection();
      if ((!sel || sel.isCollapsed || sel.rangeCount === 0 || sel.toString().trim().length < 2) && selectedHlId) {
        recolorExistingHighlight(selectedHlId, color);
        return;
      }
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      const main = document.getElementById("markable-main-content");
      if (!main || !main.contains(range.commonAncestorContainer)) {
        showToast("يرجى تحديد نص داخل المحتوى");
        return;
      }
      const startEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
      if (startEl && startEl.closest("[data-no-mark], .micro-header, .progress-strip")) {
        showToast("يرجى تحديد نص من داخل البطاقات أو الشرح");
        return;
      }
      const panel = (startEl && startEl.closest(".tab-panel")) || main;
      const sc = range.startContainer, so = range.startOffset, ec = range.endContainer, eo = range.endOffset;

      const nodes = getMarkableTextNodes(panel);
      const segments = [];
      let pos = 0, gStart = -1, gEnd = -1, snippet = "";
      nodes.forEach(n => {
        const len = n.nodeValue.length;
        if (range.intersectsNode(n)) {
          const s = n === sc ? so : 0;
          const e = n === ec ? eo : len;
          if (e > s) {
            segments.push({ node: n, s, e });
            if (gStart === -1) gStart = pos + s;
            gEnd = pos + e;
            snippet += n.nodeValue.slice(s, e);
          }
        }
        pos += len;
      });
      if (segments.length === 0 || snippet.trim().length < 2) return;

      const hlId = "hl-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
      const ctx = findClosestContextInfo(range.commonAncestorContainer);
      try {
        segments.forEach(seg => wrapSegment(seg.node, seg.s, seg.e, color, hlId));
      } catch (err) {
        document.querySelectorAll(`mark.user-hl[data-hl-id="${hlId}"]`).forEach(unwrapMark);
        showToast("تعذر تظليل هذا التحديد، جرّب تحديداً أصغر");
        return;
      }

      savedHighlights.push({
        id: hlId,
        text: snippet.trim().replace(/\s+/g, " ").slice(0, 320),
        snippet: snippet.slice(0, 1200),
        start: gStart,
        end: gEnd,
        color: color,
        colorLabel: COLOR_LABELS[color] || COLOR_LABELS.yellow,
        tabId: panel.id || ctx.tabId,
        sectionTitle: ctx.sectionTitle
      });
      sel.removeAllRanges();
      clearSelectedHighlightTarget();
      hideFloatingPopup();
      saveHighlightsState();
      showToast(`تم التظليل باللون (${COLOR_LABELS[color]}) وحفظه تلقائياً 🖍️`);
    }

function removeHighlightById(hlId) {
      if (!hlId) return;
      if (selectedHlId === hlId) clearSelectedHighlightTarget();
      document.querySelectorAll(`mark.user-hl[data-hl-id="${hlId}"]`).forEach(unwrapMark);
      savedHighlights = savedHighlights.filter(h => h.id !== hlId);
      saveHighlightsState();
      hideFloatingPopup();
      showToast("تم مسح التظليل بنجاح 🧽");
    }

function restoreOneHighlight(hl) {
      if (!hl || !hl.id || document.querySelector(`mark.user-hl[data-hl-id="${hl.id}"]`)) return;
      const color = HL_COLORS.includes(hl.color) ? hl.color : "yellow";
      const panel = document.getElementById(hl.tabId) || document.getElementById("markable-main-content");
      if (!panel) return;
      const nodes = getMarkableTextNodes(panel);
      const full = nodes.map(n => n.nodeValue).join("");
      const snip = hl.snippet || hl.text || "";
      let start = -1, end = -1;
      if (typeof hl.start === "number" && typeof hl.end === "number" && hl.snippet && full.slice(hl.start, hl.end) === hl.snippet) {
        start = hl.start; end = hl.end;
      } else if (snip.length >= 3) {
        const idx = full.indexOf(snip);
        if (idx !== -1) { start = idx; end = idx + snip.length; }
      }
      if (start === -1) return;
      const segments = [];
      let pos = 0;
      nodes.forEach(n => {
        const len = n.nodeValue.length;
        const s = Math.max(start, pos) - pos;
        const e = Math.min(end, pos + len) - pos;
        if (e > s) segments.push({ node: n, s, e });
        pos += len;
      });
      try {
        segments.forEach(seg => wrapSegment(seg.node, seg.s, seg.e, color, hl.id));
      } catch (err) {}
    }

function restoreHighlightsFromStorage() {
      savedHighlights.forEach(restoreOneHighlight);
    }

function updateHighlightCounters() {
      const n = String(savedHighlights.length);
      const a = document.getElementById("marker-count-pill");
      const b = document.getElementById("hl-total-badge");
      if (a) a.textContent = n;
      if (b) b.textContent = n;
      updateBookmarkUI();
    }

function saveHighlightsState() {
      try {
        safeLSSet(HL_STORAGE_KEY, JSON.stringify(savedHighlights));
      } catch (e) {}
      renderAggregatedHighlights();
    }

function renderAggregatedHighlights() {
      updateHighlightCounters();
      const listEl = document.getElementById("aggregated-highlights-list");
      if (!listEl) return;
      const filtered = savedHighlights.filter(h => activeHlFilter === "all" || h.color === activeHlFilter);
      if (filtered.length === 0) {
        listEl.innerHTML = `<p style="color:var(--text-muted); font-size:0.87rem;">${savedHighlights.length === 0 ? "لم تقم بتظليل أي جمل بعد. حدد أي نص في أي تبويب بالماوس أو باللمس وستتجمع هنا تلقائياً للمراجعة والطباعة." : "لا توجد نصوص مظللة في هذا التصنيف حالياً."}</p>`;
        return;
      }
      const bgMap = { yellow: "#fef9c3", green: "#dcfce7", red: "#fee2e2", purple: "#f3e8ff" };
      const borderMap = { yellow: "#eab308", green: "#16a34a", red: "#dc2626", purple: "#9333ea" };
      listEl.innerHTML = filtered.map(h => `
        <div class="mk-item" style="background:${bgMap[h.color] || "#fef9c3"}; color:#0f172a; border-right:5px solid ${borderMap[h.color] || "#eab308"}; display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem;">
          <div style="flex:1;">
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.25rem;">
              <span style="font-weight:800; font-size:0.78rem; background:rgba(15,23,42,0.08); padding:0.1rem 0.5rem; border-radius:6px;">${escHtml(h.colorLabel || COLOR_LABELS[h.color] || h.color)}</span>
              <span style="font-size:0.78rem; font-weight:700; color:#334155;">📍 القسم: ${escHtml(h.sectionTitle)}</span>
            </div>
            <div style="font-size:0.88rem; font-weight:700; line-height:1.6;">«${escHtml(h.text)}»</div>
          </div>
          <div class="no-print" style="display:flex; gap:0.35rem; flex-shrink:0;">
            <button type="button" class="mk-btn" data-jump-hl-tab="${escHtml(h.tabId)}" data-jump-hl-id="${escHtml(h.id)}" style="padding:0.25rem 0.55rem; font-size:0.75rem; background:#fff; color:#0f172a;">الانتقال</button>
            <button type="button" class="mk-btn" data-delete-hl="${escHtml(h.id)}" style="padding:0.25rem 0.55rem; font-size:0.75rem; background:#fff; color:#dc2626;">مسح</button>
          </div>
        </div>
      `).join("");
    }

function showFloatingPopupAtSelection() {
      const popup = document.getElementById("marker-floating-popup");
      if (!popup) return;
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0 || sel.toString().trim().length < 2) {
        if (!selectedHlId) popup.style.display = "none";
        return;
      }
      const main = document.getElementById("markable-main-content");
      const anchorEl = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
      if (!main || !main.contains(sel.anchorNode) || (anchorEl && anchorEl.closest("[data-no-mark], textarea, input, .micro-header, .progress-strip"))) {
        if (!selectedHlId) popup.style.display = "none";
        return;
      }
      clearSelectedHighlightTarget();
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      popup.style.display = "flex";
      const topPos = Math.max(12, rect.top - 48);
      const leftPos = Math.min(window.innerWidth - 310, Math.max(12, rect.left));
      popup.style.top = `${topPos}px`;
      popup.style.left = `${leftPos}px`;
    }

function hideFloatingPopup() {
      const popup = document.getElementById("marker-floating-popup");
      if (popup) popup.style.display = "none";
    }

function initMarker() {
      ["renderCurriculum", "selectAtlasNode", "runLedouxSimulator", "runSerotoninLab", "runReceptorExplorer", "runBrainstemDecoder", "runCstcAnalyzer", "renderQuiz"].forEach(name => {
        const orig = window[name];
        if (typeof orig !== "function") return;
        window[name] = function () {
          const r = orig.apply(this, arguments);
          restoreHighlightsFromStorage();
          return r;
        };
      });
      restoreHighlightsFromStorage();
      renderAggregatedHighlights();

      document.querySelectorAll(".marker-color-btn[data-marker-color]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeMarkerColor = btn.getAttribute("data-marker-color") || "yellow";
          isEraserMode = false;
          document.body.classList.remove("eraser-on");
          document.querySelectorAll(".marker-color-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const sel = window.getSelection();
          if (sel && !sel.isCollapsed && sel.toString().trim().length >= 2) {
            applyHighlightToSelection(activeMarkerColor);
          } else if (selectedHlId) {
            recolorExistingHighlight(selectedHlId, activeMarkerColor);
          }
        });
      });

      document.getElementById("btn-marker-eraser-mode")?.addEventListener("click", (e) => {
        isEraserMode = !isEraserMode;
        document.body.classList.toggle("eraser-on", isEraserMode);
        document.querySelectorAll(".marker-color-btn[data-marker-color]").forEach(b => {
          b.classList.toggle("active", !isEraserMode && b.getAttribute("data-marker-color") === activeMarkerColor);
        });
        e.currentTarget.classList.toggle("active", isEraserMode);
        if (isEraserMode) showToast("انقر على أي تظليل لإظهار زر الحذف الآمن 🧽");
      });

      document.getElementById("btn-jump-highlights")?.addEventListener("click", () => goTab("tab-notes"));

      const popup = document.getElementById("marker-floating-popup");
      const keepSelection = (e) => e.preventDefault();
      popup?.addEventListener("mousedown", keepSelection);
      popup?.addEventListener("pointerdown", keepSelection);

      document.querySelectorAll("#marker-floating-popup [data-apply-hl]").forEach(btn => {
        btn.addEventListener("click", () => applyHighlightToSelection(btn.getAttribute("data-apply-hl") || "yellow"));
      });

      document.getElementById("btn-popup-delete-hl")?.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (selectedHlId) {
          removeHighlightById(selectedHlId);
        }
      });

      document.getElementById("btn-popup-close")?.addEventListener("click", () => {
        clearSelectedHighlightTarget();
        hideFloatingPopup();
      });

      const maybeShow = (delay) => (e) => {
        if (e.target instanceof Element && (e.target.closest("#marker-floating-popup") || e.target.closest(".marker-studio-bar") || e.target.closest("mark.user-hl"))) return;
        setTimeout(showFloatingPopupAtSelection, delay);
      };
      document.addEventListener("mouseup", maybeShow(30));
      document.addEventListener("touchend", maybeShow(250));
      document.addEventListener("keyup", (e) => {
        if (e.key === "Escape") {
          clearSelectedHighlightTarget();
          hideFloatingPopup();
        } else if (e.shiftKey || e.key.startsWith("Arrow")) {
          setTimeout(showFloatingPopupAtSelection, 30);
        }
      });

      document.querySelectorAll("#hl-filter-bar .mk-pill[data-hl-filter]").forEach(p => {
        p.addEventListener("click", () => {
          document.querySelectorAll("#hl-filter-bar .mk-pill[data-hl-filter]").forEach(x => x.classList.remove("active"));
          p.classList.add("active");
          activeHlFilter = p.getAttribute("data-hl-filter") || "all";
          renderAggregatedHighlights();
        });
      });

      let clearAllPending = false;
      document.getElementById("btn-clear-all-hl")?.addEventListener("click", (e) => {
        if (!savedHighlights.length) return;
        if (!clearAllPending) {
          clearAllPending = true;
          const btn = e.currentTarget;
          const orig = btn.innerHTML;
          btn.innerHTML = "⚠️ اضغط للتأكيد";
          setTimeout(() => { clearAllPending = false; btn.innerHTML = orig; }, 3000);
          return;
        }
        clearAllPending = false;
        document.querySelectorAll("mark.user-hl").forEach(unwrapMark);
        savedHighlights = [];
        saveHighlightsState();
        showToast("تم مسح كل التظليلات 🗑️");
      });

      document.getElementById("btn-export-hl")?.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(savedHighlights, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "highlights_neurobiology_anxiety.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });

      document.getElementById("btn-import-hl-trigger")?.addEventListener("click", () => document.getElementById("hl-import-file")?.click());
      document.getElementById("hl-import-file")?.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const arr = JSON.parse(reader.result);
            if (!Array.isArray(arr)) throw new Error("bad");
            let added = 0;
            arr.forEach(h => {
              if (h && typeof h.id === "string" && typeof h.text === "string" && !savedHighlights.some(x => x.id === h.id)) {
                savedHighlights.push({
                  id: h.id,
                  text: h.text,
                  snippet: typeof h.snippet === "string" ? h.snippet : h.text,
                  start: h.start, end: h.end,
                  color: HL_COLORS.includes(h.color) ? h.color : "yellow",
                  colorLabel: COLOR_LABELS[h.color] || COLOR_LABELS.yellow,
                  tabId: typeof h.tabId === "string" ? h.tabId : "tab-curriculum",
                  sectionTitle: typeof h.sectionTitle === "string" ? h.sectionTitle : "ملاحظة مظللة"
                });
                added++;
              }
            });
            saveHighlightsState();
            restoreHighlightsFromStorage();
            showToast(`تم استيراد ${added} تظليل ✓`);
          } catch (err) {
            showToast("ملف غير صالح");
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      });

      // Delegate mark clicks: select instead of immediate delete!
      document.addEventListener("click", (e) => {
        const t = e.target;
        if (!(t instanceof Element)) return;
        const mk = t.closest("mark.user-hl");
        if (mk) {
          e.stopPropagation();
          const id = mk.getAttribute("data-hl-id");
          if (id) {
            selectExistingHighlight(id);
          }
          return;
        }
        const del = t.closest("[data-delete-hl]");
        if (del) {
          removeHighlightById(del.getAttribute("data-delete-hl"));
          return;
        }
        const jump = t.closest("[data-jump-hl-id]");
        if (jump) {
          const id = jump.getAttribute("data-jump-hl-id");
          goTab(jump.getAttribute("data-jump-hl-tab") || "tab-curriculum");
          setTimeout(() => {
            const el = document.querySelector(`mark.user-hl[data-hl-id="${id}"]`);
            if (!el) { showToast("لم يعد النص ظاهراً في الصفحة الحالية"); return; }
            const acc = el.closest(".micro-card");
            if (acc) {
              acc.classList.add("open");
              const sc = el.closest(".subtab-content");
              if (sc && !sc.classList.contains("active")) {
                const contents = Array.from(acc.querySelectorAll(".subtab-content"));
                const btns = acc.querySelectorAll(".subtab-btn");
                contents.forEach(c => c.classList.remove("active"));
                btns.forEach(b => b.classList.remove("active"));
                sc.classList.add("active");
                const bi = contents.indexOf(sc);
                if (btns[bi]) btns[bi].classList.add("active");
              }
            }
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 150);
          return;
        }
        if (selectedHlId && !t.closest("#marker-floating-popup") && !t.closest(".marker-studio-bar")) {
          const sel = window.getSelection();
          if (!sel || sel.isCollapsed) {
            clearSelectedHighlightTarget();
            hideFloatingPopup();
          }
        }
      });
    }

function setupFlattenHighlightsButton() {
      const btn = document.getElementById("btn-flatten-all-hl");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const marks = document.querySelectorAll("mark.user-hl");
        if (!marks.length) {
          showToast("لا توجد تظليلات تفاعلية لتثبيتها حالياً");
          return;
        }
        if (!flattenPending) {
          flattenPending = true;
          const orig = btn.innerHTML;
          btn.innerHTML = "⚠️ اضغط للتأكيد (تثبيت دائم)";
          setTimeout(() => { flattenPending = false; btn.innerHTML = orig; }, 3200);
          return;
        }
        flattenPending = false;
        marks.forEach(mk => {
          const span = document.createElement("span");
          const color = mk.getAttribute("data-hl-color") || "yellow";
          span.className = `user-hl-flat hl-${color}`;
          while (mk.firstChild) span.appendChild(mk.firstChild);
          mk.parentNode.replaceChild(span, mk);
        });
        savedHighlights = [];
        clearSelectedHighlightTarget();
        hideFloatingPopup();
        saveHighlightsState();
        btn.innerHTML = "📌 تثبيت كل التظليلات (Flatten All)";
        showToast("تم تثبيت جميع التظليلات بشكل دائم وغير تفاعلي (Flattened) 📌");
      });
    }

/* ===================== RENDER CURRICULUM (lesson 2: 3 subtabs) ===================== */
function renderCurriculum(filterSec = "all", searchQuery = "") {
  const container = document.getElementById("curriculumContainer");
  if (!container) return;
  const q = (searchQuery || "").trim().toLowerCase();
  const filtered = curriculumData.filter(item => {
    const matchSec = filterSec === "all" || item.sec === filterSec;
    const hay = (item.title + " " + item.subtitle + " " + item.definition + " " + item.miniCase + " " + item.tag).toLowerCase();
    return matchSec && (!q || hay.indexOf(q) > -1);
  });
  if (!filtered.length) {
    container.innerHTML = '<div class="card"><p>لا توجد نتائج مطابقة. جرّب كلمة أخرى أو اختر «الكل».</p></div>';
    return;
  }
  container.innerHTML = filtered.map((item, idx) => {
    const isSaved = bookmarks.includes(item.id);
    const isDone = completedMicroIds.includes(item.id);
    const flowHtml = (item.flow || []).map((step, i) =>
      '<span class="flow-step">' + step + '</span>' + (i < item.flow.length - 1 ? '<span class="flow-arrow">⬅</span>' : '')
    ).join("");
    const tableHtml = (item.tableHeaders && item.tableHeaders.length) ? (
      '<div class="table-wrap"><table><thead><tr>' +
      item.tableHeaders.map(h => '<th>' + h + '</th>').join("") + '</tr></thead><tbody>' +
      item.tableRows.map(r => '<tr>' + r.map((c, ci) => '<td data-label="' + String(item.tableHeaders[ci] || '').replace(/"/g, '') + '">' + c + '</td>').join("") + '</tr>').join("") +
      '</tbody></table></div>'
    ) : "";
    return `
      <div class="micro-card ${idx === 0 || q ? 'open' : ''} ${isDone ? 'completed-card' : ''}" id="card-${item.id}">
        <div class="micro-header" onclick="toggleMicroCard('${item.id}')">
          <div class="micro-header-left">
            <input type="checkbox" class="micro-complete-cb" ${isDone ? 'checked' : ''} onclick="toggleMicroComplete('${item.id}', event)" title="تحديد الوحدة كمكتملة" />
            <span class="micro-code">${item.code}</span>
            <div>
              <div class="card-title">${item.title}</div>
              <span class="card-subtitle">${item.subtitle}</span>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;" onclick="event.stopPropagation()">
            <span class="tag ${item.tagClass}">${item.tag}</span>
            <button class="bookmark-btn ${isSaved ? 'saved' : ''}" onclick="toggleBookmark('${item.id}')">${isSaved ? '★ محفوظ' : '☆ حفظ'}</button>
          </div>
        </div>
        <div class="micro-body">
          <div class="callout warn" style="margin-bottom:12px;">
            <div class="callout-title">🩺 الحالة الإكلينيكية التي تخدمها هذه الوحدة ${item.cond}</div>
            <p>${item.phenomena}</p>
          </div>
          <div class="micro-subtabs">
            <button class="subtab-btn active" onclick="switchSubtab('${item.id}', 'def', this)">🔬 1. الميكانيزم والجدول</button>
            <button class="subtab-btn" onclick="switchSubtab('${item.id}', 'plan', this)">💊 2. التنفيذ والقرار</button>
            <button class="subtab-btn" onclick="switchSubtab('${item.id}', 'case', this)">⚠️ 3. الأخطاء والحالة والسلامة</button>
          </div>
          <div class="subtab-content active" id="sub-${item.id}-def">
            <div class="callout">
              <div class="callout-title">🔬 التوصيف الدوائي والإكلينيكي (Definition &amp; Embedded Pearls)</div>
              <p>${item.definition}</p>
            </div>
            <div style="margin:10px 0;">
              <strong style="font-size:0.86rem; color:var(--text-secondary);">🔄 التسلسل الديناميكي (Dynamic Pathway):</strong>
              <div class="pathway-flow">${flowHtml}</div>
            </div>
            ${tableHtml}
          </div>
          <div class="subtab-content" id="sub-${item.id}-plan">
            <div class="callout success">
              <div class="callout-title">⚖️ الخطوات الإجرائية والتنفيذية (Session Steps)</div>
              <ul class="clean-list">${(item.clinicalSteps || []).map(s => '<li>' + s + '</li>').join("")}</ul>
            </div>
          </div>
          <div class="subtab-content" id="sub-${item.id}-case">
            <div class="callout danger">
              <div class="callout-title">⚠️ الأخطاء الإكلينيكية الشائعة (Common Mistakes)</div>
              <ul class="clean-list">${(item.mistakes || []).map(m => '<li>' + m + '</li>').join("")}</ul>
            </div>
            <div class="callout purple">
              <div class="callout-title">💡 الحالة التطبيقية المصغرة (Mini Case)</div>
              <p>${item.miniCase}</p>
            </div>
            <div class="callout warn">
              <div class="callout-title">🚨 ملاحظة أمان حاسمة (Clinical Correlation)</div>
              <p>${item.safetyNote}</p>
            </div>
          </div>
        </div>
      </div>`;
  }).join("");
}

function filterCurriculum(sec, btn) {
  document.querySelectorAll("#curriculumFilterBar .filter-pill").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderCurriculum(sec, document.getElementById("globalSearch") ? document.getElementById("globalSearch").value : "");
}

/* ===================== ROADMAP (4 stages) ===================== */
function renderLessonRoadmap() {
  const grid = document.getElementById("roadmapGridContainer");
  if (!grid) return;
  const stages = [
    { sec: "sec1", num: "1", title: "الخط الأول: SSRIs / SNRIs والجرعات", desc: "الفرضيات العصبية، المفاضلة بين مضادات الاسترداد، التنشيط الأولي، والجرعة/الاستمرارية." },
    { sec: "sec2", num: "2", title: "المهدئات والسحب المرن", desc: "فارماكولوجيا GABA-A، الجسر المؤقت الانتقائي، سلوكيات الأمان، واستراتيجية السحب الزائدي." },
    { sec: "sec3", num: "3", title: "البدائل غير الغاباوية", desc: "روابط α2δ، البوسبيرون، والمعدلات الأدرينالينية (بروبرانولول/كلونيدين/جوانفاسين)." },
    { sec: "sec4", num: "4", title: "القلق المقاوم والمصفوفة", desc: "مضادات الذهان غير النمطية، عتبات الاستجابة، والمصفوفة التنفيذية المفصولة." }
  ];
  const total = curriculumData.length;
  const doneTotal = completedMicroIds.length;
  const badge = document.getElementById("roadmap-overall-badge");
  if (badge) badge.textContent = doneTotal + " / " + total + " (" + Math.round(doneTotal / total * 100) + "%)";
  let foundCurrent = false;
  grid.innerHTML = stages.map(st => {
    const ids = curriculumData.filter(c => c.sec === st.sec).map(c => c.id);
    const doneInStage = ids.filter(id => completedMicroIds.includes(id)).length;
    let cls = "rm-remaining", txt = "⏳ متبقٍ", pill = "rm-status-rem";
    if (doneInStage === ids.length && ids.length) { cls = "rm-completed"; txt = "✅ مكتمل"; pill = "rm-status-done"; }
    else if (doneInStage > 0 || !foundCurrent) { cls = "rm-current"; txt = "📖 جارٍ"; pill = "rm-status-curr"; foundCurrent = true; }
    const chips = curriculumData.filter(c => c.sec === st.sec).map(c => {
      const isDone = completedMicroIds.includes(c.id);
      return '<button type="button" class="rm-jump-btn ' + (isDone ? 'done-pill' : '') + '" onclick="jumpToMicroSection(\'' + c.id + '\')">' + c.code.replace("Micro ", "") + '</button>';
    }).join("");
    return '<div class="roadmap-stage ' + cls + '">' +
      '<div class="rm-step-num">' + st.num + '</div>' +
      '<div style="min-width:0;">' +
        '<div class="roadmap-stage-title">' + st.title + '</div>' +
        '<div class="card-subtitle" style="margin:4px 0 8px;">' + st.desc + '</div>' +
        '<div class="rm-links">' + chips + '</div>' +
      '</div>' +
      '<div class="rm-status-pill ' + pill + '">' + txt + ' (' + doneInStage + '/' + ids.length + ')</div>' +
    '</div>';
  }).join("");
}

/* ===================== MEDS (28 drug cards + Egyptian market) ===================== */
let activeMedCat = "all";

function filterMeds(cat, btn) {
  activeMedCat = cat;
  document.querySelectorAll("#tab-drugs .filter-pill").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderMeds();
}

function renderMeds() {
  const box = document.getElementById("medsContainer");
  if (!box) return;
  const q = (document.getElementById("medSearchInput") ? document.getElementById("medSearchInput").value : "").trim().toLowerCase();
  const list = MEDS.filter(m => {
    const catOk = activeMedCat === "all" || m.cat === activeMedCat;
    const hay = (m.generic + " " + m.catLabel + " " + m.pharmClass + " " + m.indications + " " +
      m.brands.map(b => b.trade + " " + b.maker).join(" ")).toLowerCase();
    return catOk && (!q || hay.indexOf(q) > -1);
  });
  if (!list.length) {
    box.innerHTML = '<div class="card"><p>لا يوجد دواء مطابق لهذا البحث في هذه الفئة.</p></div>';
    return;
  }
  box.innerHTML = list.map(m => {
    const brands = (m.brands || []).slice().sort((a, b) => (b.price || 0) - (a.price || 0));
    const brandRows = brands.length ? brands.map(b =>
      '<div class="trade-option-row">' +
        '<span class="trade-name">' + b.trade + (b.originator ? ' <span title="الشركة الأصلية">👑</span>' : '') + (b.lowest ? ' <span title="الأقل سعراً">⭐</span>' : '') + '</span>' +
        '<bdi dir="ltr" class="trade-strength">' + (b.strength || '') + '</bdi>' +
        '<span class="trade-maker">' + (b.maker || '') + '</span>' +
        '<bdi dir="ltr" class="trade-price-badge">' + (b.price ? b.price + ' EGP' : '—') + '</bdi>' +
      '</div>').join("")
      : '<div class="trade-option-row"><span class="trade-name">مفيش صف سعر اتطابق بالاسم والتركيز والعبوة في المراجعة دي</span></div>';
    const statusNote = m.egyptNote ? '<div class="fig-note" style="margin-top:8px;">' + m.egyptNote + '</div>' : '';
    return `
      <div class="med-card" id="med-${m.id}">
        <div class="med-card-header">
          <div>
            <div class="med-generic-title">${m.generic}</div>
            <div class="card-subtitle">${m.pharmClass}</div>
          </div>
          <span class="tag ${m.tagClass}">${m.catLabel}</span>
        </div>
        <div class="med-fields-grid">
          <div class="med-field"><strong>الميكانيزم</strong>${m.moa}</div>
          <div class="med-field"><strong>دواعي الاستخدام</strong>${m.indications}</div>
          <div class="med-field"><strong>الجرعات والمعايرة</strong>${m.dosage}</div>
          <div class="med-field"><strong>الأشكال والتركيزات</strong>${m.formsStrengths}</div>
          <div class="med-field"><strong>مضادات الاستطباب</strong>${m.contraindications}</div>
          <div class="med-field"><strong>الآثار الجانبية</strong>${m.adverseEffects}</div>
          <div class="med-field"><strong>التداخلات</strong>${m.interactions}</div>
          <div class="med-field"><strong>المراقبة</strong>${m.monitoring}</div>
          <div class="med-field"><strong>💎 لؤلؤة إكلينيكية</strong>${m.pearls}</div>
          ${m.renal ? '<div class="med-field"><strong><span class="term-unit">الكلى<span class="en-term">Renal</span></span></strong>'+m.renal+'</div>' : ''}
          ${m.hepatic ? '<div class="med-field"><strong><span class="term-unit">الكبد<span class="en-term">Hepatic</span></span></strong>'+m.hepatic+'</div>' : ''}
          ${m.pregnancy ? '<div class="med-field"><strong><span class="term-unit">الحمل والرضاعة<span class="en-term">Pregnancy and Lactation</span></span></strong>'+m.pregnancy+'</div>' : ''}
          ${m.interactions3 ? '<div class="med-field"><strong><span class="term-unit">تداخلات محتاجة مراجعة<span class="en-term">Drug Interactions</span></span></strong>'+m.interactions3+'</div>' : ''}
        </div>
        <div class="egypt-trades-box">
          <div class="egypt-trades-title">🇪🇬 أسماء وأسعار تاريخية من المرجع المرفق</div>
          ${brandRows}
          ${statusNote}
        </div>
      </div>`;
  }).join("");
}

/* ===================== SELECTOR ===================== */
const L02_GUIDES={g:'https://www.nice.org.uk/guidance/CG113/chapter/Recommendations',s:'https://www.nice.org.uk/guidance/CG159/chapter/recommendations',o:'https://www.nice.org.uk/guidance/CG31/chapter/Recommendations',t:'https://www.nice.org.uk/guidance/ng116/chapter/recommendations',b:'https://link.springer.com/article/10.1007/s11606-025-09499-2',p:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4724794/'};
function l02Ref(k,label){return ' <small dir="ltr"><a href="'+L02_GUIDES[k]+'">'+label+'</a></small>';}
function buildSelectorPlan(){
 const k=document.getElementById('selDisorder').value, out=document.getElementById('selectorOutput');
 const cfg={
  gad:['القلق العام','العلاج النفسي المكثف أو الدوائي ممكنين حسب تفضيل الشخص. لو اختار الدوا، NICE بتوصي بـSSRI وبتقترح النظر في Sertraline أولًا.','لو التجربة ما نفعتش، راجع بديل من نفس الفئة أو SNRI. لو الاتنين مش متحمّلين، ممكن النظر في Pregabalin.','ما تستخدمش بنزوديازيبين روتينيًا؛ NICE بتستثني الاستخدام القصير وقت الأزمات.','g','NICE CG113, §§1.2.17, 1.2.23–1.2.26'],
  panic:['الهلع','راجع العلاج المعرفي السلوكي. لو هتختار دواء، NICE بتوصي بعرض SSRI مرخّص للهلع حسب النشرة المحلية.','لو SSRI مش مناسب، أو مفيش تحسن بعد تجربة كافية، ممكن النظر في Imipramine أو Clomipramine حسب التوصية.','البنزوديازيبينات ومضادات الهيستامين المهدئة ومضادات الذهان مش اختيارات روتينية للهلع في الدليل.','g','NICE CG113, §§1.3.13–1.3.16, 1.3.20–1.3.27'],
  sad:['القلق الاجتماعي','العلاج المعرفي السلوكي الفردي المخصص للقلق الاجتماعي هو البداية في NICE. لو الشخص اختار الدوا بعد مناقشة البدائل، راجع Escitalopram أو Sertraline.','لو مفيش استجابة أو الآثار غير محتملة، الدليل بيفصّل تغيير SSRI أو استخدام Venlafaxine.','فرّق بين عدم استجابة وبين استجابة جزئية؛ في الجزئية، الدليل بيذكر إضافة العلاج المعرفي السلوكي.','s','NICE CG159, §§1.3.2–1.3.6, 1.3.9–1.3.10'],
  perf:['قلق الأداء','ابدأ بفهم السياق وهل المشكلة محصورة في أداء معين ولا ضمن قلق اجتماعي أوسع.','ملقيناش في المراجعة اللي اتراجعت دليل كفاية لوصف Propranolol روتينيًا لاضطرابات القلق.','الأداة مش بتطلع جرعة تجريبية قبل الموقف.','p','Steenen et al. 2016, Discussion'],
  ocd:['الوسواس القهري','الخطوة الأولى بتختلف حسب تأثير الأعراض على الوظيفة: العلاج المعرفي السلوكي مع التعرض ومنع الاستجابة، أو SSRI، أو الاتنين لو التأثير شديد.','لو الخطة الأولى مش كفاية، ارجع لمسار المراجعة الخاص بالوسواس قبل تدعيم الدواء.','ما تستخدمش سُلّم القلق العام كأنه سُلّم الوسواس.','o','NICE CG31, §§1.5.1.1–1.5.1.4'],
  ptsd:['اضطراب ما بعد الصدمة','راجع العلاج الموجّه للصدمة. لو البالغ فضّل الدوا، NICE بتقول يُنظر في Venlafaxine أو SSRI زي Sertraline.','أي تدعيم بمضاد ذهان في حالات أعراض معطّلة ومقاومة قرار اختصاصي، مع مراجعة منتظمة.','NICE لا توصي بمضادات القلق الدوائية لمنع اضطراب ما بعد الصدمة بعد التعرض لحدث.','t','NICE NG116, §§1.6.16–1.6.18, 1.6.24–1.6.26']};
 const d=cfg[k]; if(!d)return;
 const ph=document.getElementById('selPhenotype');const sp=document.getElementById('selSpecial');const reads=[ph,sp].filter(Boolean).map(x=>x.selectedOptions[0]?.textContent).filter(Boolean);
 out.innerHTML='<div class="sel-out"><h4>خريطة مراجعة: '+d[0]+'</h4>'+['ابدأ من هنا','لو مفيش تحسن','حدود التوصية'].map((v,i)=>'<div class="sel-block"><b>'+v+'</b><p>'+d[i+1]+l02Ref(d[4],d[5])+'</p></div>').join('')+'<div class="sel-block" id="l02-selector-limits"></div></div>';
 document.getElementById('l02-selector-limits').textContent='المعطيات المختارة للمراجعة: '+reads.join('، ')+'. ارجع لبطاقة الدوا عشان تراجع الموانع والتداخلات والفئات الخاصة. الأداة مش بتطلع وصفة ولا جرعة شخصية.';
 
}
function l02OpenTaperRefs(){const t=document.querySelector('[data-lesson-tab="tables"]');switchTab('tab-tables',t);document.querySelectorAll('.tbx-chip')[2]?.click();}
function runBenzoCalc(){
 const dose=Number(document.getElementById('calcBenzoDose').value), box=document.getElementById('benzoCalcResult'); if(!box)return;if(!Number.isFinite(dose)||dose<=0){box.textContent='أدخل الجرعة اليومية اللي هتستخدمها في المثال.';return;}
 const f=new Intl.NumberFormat('en',{maximumFractionDigits:3});const vals=[.95,.9].map(x=>'<bdi dir="ltr">'+f.format(dose*x)+' mg</bdi>');
 box.innerHTML='<span class="big">مثال حسابي على نفس المستحضر</span><p>لو الطبيب حدد خفض <bdi dir="ltr">5%</bdi> أو <bdi dir="ltr">10%</bdi> من الجرعة اليومية الحالية، الناتج الحسابي هو '+vals[0]+' أو '+vals[1]+' على الترتيب. ده مش اقتراح للجرعة الجاية، ولا تحويل لدوا تاني.</p><p>ده مثال حسابي فقط. لو عايز تراجع وتيرة البداية وفترة الرصد، افتح مقارنة المرجعين في الجداول. <button type="button" class="util-btn" onclick="l02OpenTaperRefs()">افتح مقارنة المرجعين في الجداول</button></p>'+l02Ref('b','Joint BZD Tapering Guideline (2025), Recommendations 6–9');
}
function runTitrationCalc(){
 const box=document.getElementById('titrationCalcResult'), e=document.getElementById('calcResponsePct');if(!box||!e)return;
 const pct=Number(e.value);if(!Number.isFinite(pct)||pct<0||pct>100){box.textContent='اختار نسبة بين صفر ومية.';return;}
 box.innerHTML='<span class="big">التحسن المُدخل: <bdi dir="ltr">'+pct+'%</bdi></span><p>دي قراءة المدخل بس، مش حكم بالهدأة أو الفشل. قبل المقارنة اسأل: استخدمت نفس المقياس؟ الجرعة والمدة مناسبين للتشخيص؟ في آثار جانبية أو صعوبة في الالتزام؟</p><p>مواعيد المراجعة تختلف حسب الاضطراب؛ راجع توصيات متابعة القلق العام والهلع منفصلة بدل تطبيق قاعدة واحدة.</p>'+l02Ref('g','NICE CG113, §§1.2.32–1.2.33, 1.3.27–1.3.28');
}

/* ===================== SEARCH + INIT ===================== */
function handleGlobalSearch(val) {
  const q = (val || "").trim();
  if (!q) { renderCurriculum("all", ""); return; }
  const low = q.toLowerCase();
  const medHit = MEDS.some(m => (m.generic + " " + m.catLabel + " " + m.pharmClass).toLowerCase().indexOf(low) > -1 ||
    m.brands.some(b => (b.trade || "").toLowerCase().indexOf(low) > -1));
  if (medHit) {
    const navBtn = document.querySelector('.nav-tab[onclick*="tab-drugs"]');
    switchTab("tab-drugs", navBtn);
    const mi = document.getElementById("medSearchInput");
    if (mi) mi.value = q;
    renderMeds();
    return;
  }
  const navBtn2 = document.querySelector('.nav-tab[onclick*="tab-curriculum"]');
  switchTab("tab-curriculum", navBtn2);
  renderCurriculum("all", q);
}

window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = safeLSGet(KEY + "_theme") || "arsenal";
  setTheme(savedTheme);
  const savedDark = safeLSGet(KEY + "_mode") !== "light";
  setDarkMode(savedDark);
  const savedFont = safeLSGet(KEY + "_font") || "cairo-crisp";
  setFontProfile(savedFont);
  const savedNotes = safeLSGet(KEY + "_notes") || "";
  const notesEl = document.getElementById("personalNotesArea");
  if (notesEl) notesEl.value = savedNotes;

  renderCurriculum();
  updateProgressUI();
  renderLessonRoadmap();
  renderMeds();
  initFlashcardsUI();
  setupFlattenHighlightsButton();
  renderQuizSafe();
  updateBookmarkUI();
  initMarker();
});

function renderQuizSafe() {
  try { qzPaintSwitch(); } catch (e) {}
}

/* ===================== QUIZ DATA NORMALISATION ===================== */
if (typeof QZ_BANK !== "undefined" && Array.isArray(QZ_BANK)) {
  QZ_BANK.forEach(function (q) {
    if (q && Array.isArray(q.options)) {
      q.options = q.options.map(function (o) { return String(o).replace(/^[A-Da-d][.)]\s*/, ""); });
    }
  });
}
/* ===================== QUIZ BUTTON WIRING + SMALL PATCHES ===================== */
document.addEventListener("DOMContentLoaded", function () {
  const hintBtn = document.getElementById("qz-hintBtn");
  if (hintBtn) hintBtn.addEventListener("click", function () {
    const q = QZ_BANK[qzOrder[qzIdx]];
    const hb = document.getElementById("qz-hintBox");
    if (!q || !hb) return;
    hb.textContent = "💡 " + (q.hint || "راجع الفكرة الأساسية في الوحدة المرتبطة بالسؤال.");
    hb.style.display = "block";
    this.disabled = true;
  });
  const nextBtn = document.getElementById("qz-nextBtn");
  if (nextBtn) nextBtn.addEventListener("click", function () {
    if (qzIdx + 1 >= qzOrder.length) { qzShowResult(); return; }
    qzIdx++;
    qzRender();
  });
  // mark the flashcard action bar height so the sticky bar never covers the card
  const bar = document.getElementById("fcActionBar");
  if (bar) {
    const setPad = function () {
      const sc = document.querySelector(".fc-scene");
      if (sc) sc.style.paddingBottom = (bar.offsetHeight + 8) + "px";
    };
    setTimeout(setPad, 300);
    setTimeout(setPad, 1200);
    window.addEventListener("resize", setPad);
  }
});



document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('.table-wrap table, table.mtx').forEach(function(t){
    var hs=[].map.call(t.querySelectorAll('thead th'),function(th){return th.textContent.trim();});
    if(!hs.length) return;
    t.querySelectorAll('tbody tr').forEach(function(tr){
      [].forEach.call(tr.children,function(td,i){
        if(td.tagName==='TD' && !td.getAttribute('data-label') && hs[i]) td.setAttribute('data-label',hs[i]);
      });
    });
  });
});

(function(){
  function boot(){
    var card=document.getElementById('fcCard3D');
    var front=document.getElementById('fcFrontFace'), back=document.getElementById('fcBackFace');
    if(!card||!front||!back) return;
    function naturalH(face){
      var p=face.style.position, t=face.style.transform, v=face.style.visibility;
      face.style.position='static'; face.style.transform='none'; face.style.visibility='hidden';
      var h=face.offsetHeight;
      face.style.position=p; face.style.transform=t; face.style.visibility=v;
      return h;
    }
    function fit(){
      var h=Math.max(330, naturalH(front), naturalH(back))+4;
      card.style.height=h+'px';
    }
    function later(){ setTimeout(fit,60); setTimeout(fit,320); setTimeout(fit,900); }
    ['flipFlashcard','nextFlashcard','prevFlashcard','renderCurrentFlashcard','applyFlashcardFilters','markFlashcardStatus','toggleDifficultReviewMode','shuffleFlashcards'].forEach(function(fn){
      var orig=window[fn];
      if(typeof orig!=='function') return;
      window[fn]=function(){ var r=orig.apply(this,arguments); later(); return r; };
    });
    window.addEventListener('resize',later);
    var tick=setInterval(function(){
      var panel=document.getElementById('tab-flashcards');
      if(!panel||!panel.classList.contains('active')) return;
      var need=Math.max(330, naturalH(front), naturalH(back))+4;
      if(Math.abs(parseFloat(card.style.height||0)-need)>2) card.style.height=need+'px';
    },900);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){later();});
    later();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
