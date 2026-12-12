const MEDS = [
 {
  "id": "med-escitalopram",
  "generic": "Escitalopram",
  "cat": "SSRI",
  "catLabel": "SSRI",
  "tagClass": "tag-teal",
  "pharmClass": "<span class=\"term-unit\">مثبط انتقائي لإعادة قبط السيروتونين <span class=\"en-term\">SSRI</span></span>",
  "moa": "بيثبط إعادة قبط السيروتونين عند الناقل.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 283; <a href=\"https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/021365s041lbl.pdf\">FDA Lexapro US label §12.1</a></small><p>تغيّر حساسية المستقبلات الذاتية تفسير سائد مطروح لتأخر الأثر، مش ميعاد ثابت للتحسن في القلق. <span class=\"l02-grade\">فرضية سائدة</span><br><small class=\"l02-src\" dir=\"ltr\">Commons &amp; Linnros 2019, pp. 3048–3052, DOI 10.1021/acschemneuro.8b00698</small></p>",
  "indications": "النشرة البريطانية بتذكر الاكتئاب، الهلع مع أو من غير رهاب الساحة، القلق الاجتماعي، القلق العام والوسواس القهري. ده بيان ترخيص النشرة دي، مش حكم على الترخيص المصري.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram SmPC, §4.1</a></small>",
  "dosage": "في الهلع: <bdi dir=\"ltr\">5 mg/day</bdi> في أول أسبوع، ثم <bdi dir=\"ltr\">10 mg/day</bdi>؛ ممكن الزيادة حسب الاستجابة لحد <bdi dir=\"ltr\">20 mg/day</bdi>. في القلق العام: البداية <bdi dir=\"ltr\">10 mg/day</bdi> والحد في النشرة <bdi dir=\"ltr\">20 mg/day</bdi>. جرعات كبار السن والقصور الكبدي ليها قواعد منفصلة في نفس القسم.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram SmPC, §4.2</a></small>",
  "formsStrengths": "المرجع بيذكر أقراص <bdi dir=\"ltr\">5, 10, 20 mg</bdi>، ومحلول فموي <bdi dir=\"ltr\">5 mg/5 mL</bdi>؛ ده مش إثبات توافرها في مصر.<br><small dir=\"ltr\">Stahl 8e, p. 285</small>",
  "contraindications": "مثبطات MAO بحسب نوعها، وإطالة QT المعروفة أو الخلقية، أو الجمع مع أدوية معروف إنها بتطوّل QT، موانع في النشرة البريطانية. دليل Stahl بيذكر Pimozide تحديدًا.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram SmPC, §§4.3–4.5</a>; Stahl 8e, p. 286</small>",
  "adverseEffects": "غثيان وأعراض هضمية، اضطراب النوم أو تنشيط في البداية، ومشاكل في الوظيفة الجنسية. النشرة كمان بتنبّه لنقص الصوديوم والنزيف وإطالة QT.<br><small dir=\"ltr\">Stahl 8e, pp. 284–285; <a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram SmPC, §§4.4, 4.8</a></small>",
  "interactions": "الترامادول ممكن يزود خطر التشنجات؛ مضادات الالتهاب غير الستيرويدية ومضادات التخثر ممكن تزود النزيف؛ الجمع مع مثبطات MAO يعرّض لمتلازمة السيروتونين.<br><small dir=\"ltr\">Stahl 8e, p. 285</small>",
  "monitoring": "تابع التدهور والأفكار الانتحارية خصوصًا في البداية وبعد تعديل الجرعة. النشرة بتطلب تصحيح نقص البوتاسيوم أو المغنيسيوم قبل البدء، وبتقول يُنظر في رسم القلب قبل العلاج عند وجود مرض قلبي مستقر.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram SmPC, §4.4</a></small>",
  "pearls": "متخلطش مدد الاستمرار بين التشخيصات: في القلق العام لما الدوا يشتغل، NICE بتوصي بالاستمرار سنة على الأقل. في الهلع مع التحسن، التوصية ست شهور على الأقل من الوصول للجرعة المثلى، وبعدها ممكن السحب التدريجي.<br><small dir=\"ltr\"><a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §§1.2.33, 1.3.27</a></small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Cipralex",
    "strength": "10 mg (28 tab)",
    "maker": "Lundbeck - الأصلي",
    "price": 392,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Cipra-Pro",
    "strength": "10 mg (30 tab)",
    "maker": "Marcyrl - محلي",
    "price": 237,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Estikan",
    "strength": "20 mg (14 tab)",
    "maker": "Hikma - محلي",
    "price": 106,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Moodamash",
    "strength": "20 mg (14 tab)",
    "maker": "Mash - محلي",
    "price": 80,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Moodamash",
    "strength": "10 mg (14 tab)",
    "maker": "Mash - محلي",
    "price": 63,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Estikan",
    "strength": "10 mg (14 tab)",
    "maker": "Hikma - محلي",
    "price": 48,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "النشرة البريطانية ما بتطلبش تعديل في القصور الخفيف أو المتوسط وبتنصح بالحذر في الشديد حسب تصفية الكرياتينين. Maudsley بيفصل تحذير جرعة بداية أقل في القصور الشديد، ويذكر إشارة رصدية لموت قلبي مفاجئ في مرضى الغسيل مع Escitalopram أو Citalopram مقارنة ببعض أدوية الفئة. دي مش علاقة سببية مثبتة.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram UK SmPC, §4.2; Maudsley 15e, Table 8.9, p. 773</a></small>",
  "hepatic": "النشرة البريطانية بتذكر <bdi dir=\"ltr\">5 mg/day</bdi> أول أسبوعين في القصور الخفيف أو المتوسط، والزيادة إلى <bdi dir=\"ltr\">10 mg/day</bdi> حسب الاستجابة. القصور الشديد يحتاج حذر وتدرّج أبطأ.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram UK SmPC, §4.2; Maudsley 15e, Table 8.2, p. 757</a></small>",
  "pregnancy": "الرصد أثناء الحمل ما يديش حكم واحد لكل الحالات. النشرة البريطانية بتقول يُستخدم عند الضرورة بعد تقييم الفايدة والخطر، وتذكر أعراض محتملة عند المولود مع التعرض المتأخر، وتحذر من الوقف المفاجئ في الحمل. الدوا متوقّع يخرج في اللبن حسب النشرة.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram UK SmPC, §4.6</a></small>",
  "interactions3": "النشرة البريطانية بتفرّق بين أنواع مثبطات MAO واتجاه التبديل. الجمع مع المثبط غير الانتقائي غير العكوس مانع؛ ومدة الفصل مش واحدة في الاتجاهين. مضادات التخثر ومضادات الالتهاب ممكن تزود النزيف، وTramadol ممكن يزود خطر متلازمة السيروتونين والتشنجات.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/9906/smpc\">Escitalopram UK SmPC, §§4.3–4.5; Stahl 8e, p. 285</a></small>"
 },
 {
  "id": "med-sertraline",
  "generic": "Sertraline",
  "cat": "SSRI",
  "catLabel": "SSRI",
  "tagClass": "tag-teal",
  "pharmClass": "<span class=\"term-unit\">مثبط انتقائي لإعادة قبط السيروتونين <span class=\"en-term\">SSRI</span></span>",
  "moa": "بيثبط إعادة قبط السيروتونين، وله أثر على ناقل الدوبامين. الأثر على الناقل مش دليل مستقل على الفايدة الإكلينيكية.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 753; Stahl Essential 5e, printed p. 294, Fig. 7-17</small>",
  "indications": "المرجع بيذكر الهلع والقلق الاجتماعي واضطراب ما بعد الصدمة والوسواس والاكتئاب. لو مريض القلق العام اختار العلاج الدوائي، NICE بتقترح النظر في Sertraline أولًا وبتنبه إن الاستخدام ده كان خارج الترخيص البريطاني وقت التوصية.<br><small dir=\"ltr\">Stahl 8e, p. 753; <a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §1.2.23</a></small>",
  "dosage": "في الهلع أو القلق الاجتماعي أو اضطراب ما بعد الصدمة: يبدأ <bdi dir=\"ltr\">25 mg/day</bdi> ثم <bdi dir=\"ltr\">50 mg/day</bdi> بعد أسبوع. التدرج بعد كده حسب الاستجابة وقدرة المريض يستحمل الآثار <bdi class=\"l02-latin\" dir=\"ltr\">Tolerability</bdi>؛ الحد المعتاد في المرجع <bdi dir=\"ltr\">200 mg/day</bdi>.<br><small dir=\"ltr\">Stahl 8e, pp. 755–756</small>",
  "formsStrengths": "أقراص <bdi dir=\"ltr\">25, 50, 100 mg</bdi> حسب المرجع؛ توافرها في مصر محتاج مصدر منفصل.<br><small dir=\"ltr\">Stahl 8e, p. 755</small>",
  "contraindications": "المرجع بيذكر مثبطات MAO وPimozide وThioridazine والحساسية المعروفة. المركز الفموي اللي فيه كحول ما يتاخدش مع Disulfiram.<br><small dir=\"ltr\">Stahl 8e, p. 757</small>",
  "adverseEffects": "أعراض هضمية، منها الإسهال، وأرق أو تهدئة، وتنشيط مبكر، ومشاكل في الوظيفة الجنسية.<br><small dir=\"ltr\">Stahl 8e, p. 754</small>",
  "interactions": "الجمع مع مثبطات MAO ممكن يسبب متلازمة السيروتونين. النزيف ممكن يزيد مع مضادات التخثر أو مضادات الالتهاب غير الستيرويدية، ومستويات مضادات الاكتئاب ثلاثية الحلقات ممكن تعلى.<br><small dir=\"ltr\">Stahl 8e, p. 756</small>",
  "monitoring": "تابع تنشيط المزاج والأفكار الانتحارية، خصوصًا عند البداية وتعديل الجرعة. تابع قدرة المريض يستحمل الآثار <bdi class=\"l02-latin\" dir=\"ltr\">Tolerability</bdi>، بما فيه الأعراض الهضمية والوظيفة الجنسية، بدل افتراض إن المريض هيذكرها لوحده.<br><small dir=\"ltr\">Stahl 8e, pp. 754–756</small>",
  "pearls": "في الهلع، <bdi dir=\"ltr\">25 mg/day</bdi> جرعة بداية عشان نقلّل صعوبة تحمّل البداية <bdi class=\"l02-latin\" dir=\"ltr\">Tolerability</bdi>. الانتقال لـ<bdi dir=\"ltr\">50 mg/day</bdi> هو الخطوة التالية في جدول المرجع، مش محتاج اعتبارها جرعة دون علاجية.<br><small dir=\"ltr\">Stahl 8e, pp. 755–756</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Surpass",
    "strength": "100 mg (30 tab)",
    "maker": "Global Napi - محلي",
    "price": 177,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Lustral",
    "strength": "50 mg (20 tab)",
    "maker": "Pfizer - الأصلي",
    "price": 136,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Moodapex",
    "strength": "100 mg (30 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 123,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Moodapex",
    "strength": "50 mg (30 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 111,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Surpass",
    "strength": "50 mg (30 tab)",
    "maker": "Global Napi - محلي",
    "price": 102,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Seserine",
    "strength": "50 mg (30 tab)",
    "maker": "Adwia - محلي",
    "price": 75,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "مفيش تعديل جرعة — الحركية ما اتغيرتش في دراسات الجرعة الواحدة، ومفيش بيانات على الجرعات المتكررة؛ يُستخدم بحذر لأن فشل كلوي حاد اتسجل معاه<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.9, p. 774.</small>",
  "hepatic": "نشرة Zoloft للأقراص والمحلول بتذكر إن البداية والمدى العلاجي في القصور الخفيف نص الجرعة المعتادة، وإن الاستخدام مش موصى بيه في المتوسط أو الشديد. ده حكم المستحضرات دي؛ ما يتنقلش للكبسولات تلقائيًا.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fe9e8b7d-61ea-409d-84aa-3ebd79a046b5\">Zoloft US label, §§2.4, 8.6; Maudsley 15e, Table 8.2, p. 758</a></small>",
  "pregnancy": "Maudsley بيذكر تعرض مشيمي أقل في بعض المقارنات، مش حكم إنه خالي من المخاطر. نشرة Zoloft بتذكر بيانات التعرض المتأخر واحتمال أعراض تكيف عند المولود؛ وفي الرضاعة اتقاس مستوى منخفض من الدوا ومستقلبه في اللبن.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fe9e8b7d-61ea-409d-84aa-3ebd79a046b5\">Maudsley 15e, ch. 7, pp. 720–721; Zoloft US label, §§8.1–8.2</a></small>",
  "interactions3": "راجع موانع مثبطات MAO وPimozide في النشرة. مضادات الالتهاب غير الستيرويدية ومضادات التخثر ممكن تزود خطر النزيف. بعض أدوية CYP2D6 ممكن يزيد التعرض لها؛ التأثير مش واحد مع كل دواء.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fe9e8b7d-61ea-409d-84aa-3ebd79a046b5\">Zoloft US label, §§4, 5.3, 7.1</a></small>"
 },
 {
  "id": "med-paroxetine",
  "generic": "Paroxetine",
  "cat": "SSRI",
  "catLabel": "SSRI",
  "tagClass": "tag-teal",
  "pharmClass": "<span class=\"term-unit\">مثبط انتقائي لإعادة قبط السيروتونين <span class=\"en-term\">SSRI</span></span>",
  "moa": "بيثبط إعادة قبط السيروتونين وله تأثير خفيف مضاد للكولين.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 619; Stahl Essential 5e, printed pp. 294–295, Fig. 7-18</small>",
  "indications": "المرجع بيذكر الهلع والقلق العام والقلق الاجتماعي والوسواس واضطراب ما بعد الصدمة والاكتئاب.<br><small dir=\"ltr\">Stahl 8e, p. 619</small>",
  "dosage": "للأقراص العادية في الهلع، البداية <bdi dir=\"ltr\">10 mg/day</bdi> والتدرج حسب التحمل؛ الحد المعتاد في المرجع <bdi dir=\"ltr\">60 mg/day</bdi>. المستحضر ممتد المفعول ليه جرعات مختلفة.<br><small dir=\"ltr\">Stahl 8e, p. 621</small>",
  "formsStrengths": "أقراص عادية <bdi dir=\"ltr\">10, 20, 30, 40 mg</bdi> وأقراص مضبوطة التحرر <bdi dir=\"ltr\">12.5, 25, 37.5 mg</bdi> حسب المرجع، مش إثبات توافر محلي.<br><small dir=\"ltr\">Stahl 8e, p. 621</small>",
  "contraindications": "المرجع بيذكر مثبطات MAO، وThioridazine، وPimozide، وTamoxifen، والحساسية المعروفة. ناقش الحمل كمسألة موازنة مخاطر منفصلة، مش تحت نفس قائمة الموانع المطلقة.<br><small dir=\"ltr\">Stahl 8e, pp. 623–624</small>",
  "adverseEffects": "جفاف الفم والإمساك والنعاس، وزيادة الوزن، ومشاكل في الوظيفة الجنسية. أعراض الانقطاع مهمة وبتدخل في اختيار الدوا نفسه.<br><small dir=\"ltr\">Stahl 8e, pp. 620–622; <a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §1.2.24</a></small>",
  "interactions": "تثبيط CYP2D6 ممكن يقلل تنشيط Tamoxifen. المرجع بينبّه كمان لاحتمال ارتفاع مستويات بعض حاصرات بيتا ومضادات الاكتئاب ثلاثية الحلقات.<br><small dir=\"ltr\">Stahl 8e, pp. 622–623; Maudsley 15e, p. 401</small>",
  "monitoring": "تابع الوزن والوظيفة الجنسية والتنشيط والأفكار الانتحارية، وراجع قائمة الأدوية قبل البدء؛ التداخلات جزء من القرار.<br><small dir=\"ltr\">Stahl 8e, pp. 620, 622–623</small>",
  "pearls": "اتفق من البداية على خطة للإيقاف التدريجي. NICE بتنبّه لميل Paroxetine لأعراض الانقطاع، فده يدخل في الاختيار والمتابعة.<br><small dir=\"ltr\"><a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §§1.2.24, 1.3.28–1.3.30</a></small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Seroxat CR",
    "strength": "CR 25 mg (30 tab)",
    "maker": "GSK - الأصلي",
    "price": 321,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Seroxat CR",
    "strength": "CR 12.5 mg (30 tab)",
    "maker": "GSK - الأصلي",
    "price": 242,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Paroxetine CR",
    "strength": "CR 37.5 mg (30 tab)",
    "maker": "Eva pharma - محلي",
    "price": 132,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Paroxedep CR",
    "strength": "CR 37.5 mg (30 tab)",
    "maker": "Apex - محلي",
    "price": 117,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Paroxetine CR",
    "strength": "CR 25 mg (30 tab)",
    "maker": "Eva pharma - محلي",
    "price": 105,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Paroxedep CR",
    "strength": "CR 25 mg (30 tab)",
    "maker": "Apex - محلي",
    "price": 99,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Paroxetine CR",
    "strength": "CR 12.5 mg (30 tab)",
    "maker": "Eva pharma - محلي",
    "price": 99,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Paroxedep CR",
    "strength": "CR 12.5 mg (30 tab)",
    "maker": "Apex - محلي",
    "price": 81,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "الجدول بيعرض أكتر من اقتراح لبداية الفوري في القصور الكلوي؛ وفي القصور الشديد بيفصل المستحضر الممتد وحدوده حسب التشخيص. ما تستخدمش أرقام الجدول على إنها نشرة محلية موحدة.<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15e, Table 8.9, p. 774</small>",
  "hepatic": "الدوا بيتراكم مع الجرعات المتكررة، وتعديل الجرعة مطلوب في القصور الكبدي؛ مع خطر نزيف أعلى<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.2, p. 758.</small>",
  "pregnancy": "<b>الحمل:</b> بيعدّي المشيمة، والدراسات الكبيرة ما لقتش زيادة في عيوب القلب بعد ضبط المرض النفسي، لكن فيه إشارة أعلى لعيوب القلب اتذكرت مع باروكستين وفلوكستين في دراسات أصغر<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, p. 720. <b>الرضاعة:</b> بيتفرز في اللبن بكميات؛ الاختيار بين إيقاف الدوا أو الرضاعة — Stahl 8e, p. 624.</small>",
  "interactions3": "Paroxetine بيثبط CYP2D6، وده ممكن يقلل تكوين المستقلب النشط لـTamoxifen؛ ده سبب لمراجعة الاختيار. مثبطات MAO لها موانع حسب النشرة، ومع مضادات التخثر أو مضادات الالتهاب راجع خطر النزيف.<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, pp. 622–624; Maudsley 15e, pp. 401, 404</small>"
 },
 {
  "id": "med-fluoxetine",
  "generic": "Fluoxetine",
  "cat": "SSRI",
  "catLabel": "SSRI",
  "tagClass": "tag-teal",
  "pharmClass": "<span class=\"term-unit\">مثبط انتقائي لإعادة قبط السيروتونين <span class=\"en-term\">SSRI</span></span>",
  "moa": "بيثبط إعادة قبط السيروتونين وله خصائص مضادة لمستقبل السيروتونين 2C.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 315; Stahl Essential 5e, printed p. 293, Fig. 7-16</small>",
  "indications": "المرجع بيذكر الهلع والاكتئاب والوسواس والنهام العصبي. مجرد ذكر الاستعمال مش معناه إنه مرخّص لكل حالة في مصر.<br><small dir=\"ltr\">Stahl 8e, p. 315</small>",
  "dosage": "الجرعة بتتحدد حسب التشخيص. في الاكتئاب أو الوسواس المرجع بيذكر بداية <bdi dir=\"ltr\">20 mg/day</bdi>؛ ما تنقلش البداية دي تلقائيًا لمريض الهلع.<br><small dir=\"ltr\">Stahl 8e, p. 317</small>",
  "formsStrengths": "المرجع بيذكر كبسولات <bdi dir=\"ltr\">10, 20, 40 mg</bdi> ومحلول فموي <bdi dir=\"ltr\">20 mg/5 mL</bdi>؛ دي أشكال المرجع مش إثبات توافر محلي.<br><small dir=\"ltr\">Stahl 8e, p. 317</small>",
  "contraindications": "المرجع بيذكر مثبطات MAO وThioridazine وPimozide وTamoxifen والحساسية المعروفة.<br><small dir=\"ltr\">Stahl 8e, p. 318</small>",
  "adverseEffects": "أعراض هضمية، اضطراب النوم، صداع، ومشاكل في الوظيفة الجنسية.<br><small dir=\"ltr\">Stahl 8e, p. 316</small>",
  "interactions": "مثبطات MAO: متلازمة السيروتونين. مضادات الالتهاب غير الستيرويدية ومضادات التخثر: النزيف ممكن يزيد. Tramadol: خطر التشنجات يزيد.<br><small dir=\"ltr\">Stahl 8e, p. 318</small>",
  "monitoring": "تابع التنشيط والأفكار الانتحارية؛ وخد بالك لو في تاريخ تشنجات أو اضطراب ثنائي القطب.<br><small dir=\"ltr\">Stahl 8e, pp. 317–318</small>",
  "pearls": "لو هتبدّل لمثبط MAO، الدليل بيذكر فاصل لا يقل عن خمس أسابيع بعد وقف Fluoxetine.<br><small dir=\"ltr\">Stahl 8e, p. 318</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Prozac",
    "strength": "20 mg (14 cap)",
    "maker": "Eli Lilly - الأصلي",
    "price": 118,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Philozac",
    "strength": "20 mg (30 cap)",
    "maker": "Amoun - محلي",
    "price": 75,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Flutin",
    "strength": "20 mg (14 cap)",
    "maker": "EIPICO - محلي",
    "price": 26,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Philozac",
    "strength": "20 mg (10 cap)",
    "maker": "Amoun - محلي",
    "price": 11,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Philozac",
    "strength": "10 mg (10 cap)",
    "maker": "Amoun - محلي",
    "price": 9,
    "originator": false,
    "lowest": false
   }
  ],
  "hepatic": "استقلاب كبدي واسع وعمر نصفي طويل بيزيد في القصور الكبدي، وبيتراكم في التليف الكبدي المعاوض؛ خفض الجرعة ٥٠٪ على الأقل<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Table 8.2, p. 757</b>.</small>",
  "renal": "الجدول بيقترح الجرعة المعتادة مع معدل ترشيح من <bdi dir=\"ltr\">20–50 mL/min</bdi>، وجرعة منخفضة أو يوم بعد يوم لو أقل من <bdi dir=\"ltr\">20 mL/min</bdi>، مع التدرج حسب الاستجابة.<br><small dir=\"ltr\">Maudsley 15e, Table 8.9, p. 773</small>",
  "pregnancy": "إشارة لعيوب القلب مع فلوكستين وباروكستين، ودراسات تانية ملقيتش ارتباط<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Chapter 7, p. 720</b>.</small>",
  "interactions3": "مثبطات MAO: خطر متلازمة السيروتونين. Tramadol: خطر التشنجات يزيد. مضادات التخثر أو NSAIDs: خطر النزيف ممكن يزيد.<br><small dir=\"ltr\">Stahl 8e, p. 318</small>"
 },
 {
  "id": "med-fluvoxamine",
  "generic": "Fluvoxamine",
  "cat": "SSRI",
  "catLabel": "SSRI",
  "tagClass": "tag-teal",
  "pharmClass": "<span class=\"term-unit\">مثبط انتقائي لإعادة قبط السيروتونين <span class=\"en-term\">SSRI</span></span>",
  "moa": "بيثبط إعادة قبط السيروتونين، وبيرتبط بمستقبل سيجما-واحد؛ الارتباط مش دليل إنه سبب التحسن.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 339; Stahl Essential 5e, printed p. 295, Fluvoxamine: An SSRI with σ1 Receptor Binding</small>",
  "indications": "المرجع بيذكر الوسواس مع الشكل العادي والممتد، والقلق الاجتماعي مع الشكل الممتد. تحديد الترخيص المصري محتاج مصدر محلي.<br><small dir=\"ltr\">Stahl 8e, p. 339</small>",
  "dosage": "للشكل الفوري، المرجع بيذكر بداية <bdi dir=\"ltr\">50 mg/day</bdi> والتدرج حسب الاستجابة والتحمل، وحد <bdi dir=\"ltr\">300 mg/day</bdi>. ما تنقلش نفس نظام المعايرة تلقائيًا للشكل الممتد.<br><small dir=\"ltr\">Stahl 8e, p. 341</small>",
  "formsStrengths": "أقراص <bdi dir=\"ltr\">25, 50, 100 mg</bdi> وكبسولات مضبوطة التحرر <bdi dir=\"ltr\">100, 150 mg</bdi> في المرجع، مش إثبات توافر محلي.<br><small dir=\"ltr\">Stahl 8e, p. 341</small>",
  "contraindications": "المرجع بيذكر مثبطات MAO وThioridazine وPimozide وTizanidine وAlosetron وRamelteon والحساسية المعروفة.<br><small dir=\"ltr\">Stahl 8e, p. 342</small>",
  "adverseEffects": "غثيان وأعراض هضمية، أرق أو تهدئة، ومشاكل في الوظيفة الجنسية.<br><small dir=\"ltr\">Stahl 8e, p. 340</small>",
  "interactions": "تثبيط CYP1A2 ممكن يرفع مستويات Theophylline وClozapine؛ الجمع مع الكافيين أو Theophylline ممكن يزود التنشيط.<br><small dir=\"ltr\">Stahl 8e, p. 342</small>",
  "monitoring": "راجع قائمة الأدوية قبل المعايرة؛ احتمال رفع مستويات أدوية زي Clozapine وTheophylline له أثر مباشر على قرار الجمع أو تعديل الجرعة.<br><small dir=\"ltr\">Stahl 8e, p. 342</small>",
  "pearls": "عند التبديل بين مضادات الاكتئاب، راجع فترة الفصل في المرجع حسب نوع الدوا بدل استخدام نفس الفاصل لكل الأدوية.<br><small dir=\"ltr\">Stahl 8e, p. 342</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Faverin",
    "strength": "50 mg (60 tab)",
    "maker": "Abbott - الأصلي",
    "price": 262,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Faverin",
    "strength": "100 mg (30 tab)",
    "maker": "Abbott - الأصلي",
    "price": 261,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Statomine",
    "strength": "100 mg (30 tab)",
    "maker": "Mash premiere - محلي",
    "price": 165,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Statomine",
    "strength": "50 mg (30 tab)",
    "maker": "Mash premiere - محلي",
    "price": 114,
    "originator": false,
    "lowest": false
   }
  ],
  "hepatic": "استقلاب كبدي وتراكم مع الجرعات المتكررة؛ تعديل الجرعة لازم في القصور الكبدي، وخطر السمية الكبدية منخفض<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Table 8.2, p. 757</b>.</small>",
  "renal": "القصور الكلوي مش باين إنه بيغيّر الحرائك الدوائية، لكن الشركة البريطانية بتنصح بالبدء بجرعة منخفضة.<br><small dir=\"ltr\">Maudsley 15e, Table 8.9, p. 773</small>",
  "pregnancy": "مفيش دراسات مضبوطة في الحوامل. قرار الاستمرار بيوازن مخاطر العلاج مع مخاطر عدم العلاج؛ الاستمرار ممكن يكون لازم لبعض الحالات.<br><small dir=\"ltr\">Stahl 8e, p. 343</small>",
  "interactions3": "مثبطات MAO: خطر متلازمة السيروتونين. Theophylline وClozapine: مستوياتهم ممكن تعلى بسبب تثبيط CYP1A2. Alprazolam وTriazolam: التصفية ممكن تقل.<br><small dir=\"ltr\">Stahl 8e, p. 342</small>"
 },
 {
  "id": "med-venlafaxine",
  "generic": "Venlafaxine",
  "cat": "SNRI",
  "catLabel": "SNRI",
  "tagClass": "tag-blue",
  "pharmClass": "<span class=\"term-unit\">مثبط إعادة قبط السيروتونين والنورأدرينالين <span class=\"en-term\">SNRI</span></span>",
  "moa": "بيثبط إعادة قبط السيروتونين والنورأدرينالين.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 873; Stahl Essential 5e, printed p. 299, Fig. 7-28</small>",
  "indications": "المرجع بيذكر الاكتئاب والقلق العام والقلق الاجتماعي والهلع. لازم تفرّق بين دواعي الاستعمال وبين ترخيص كل مستحضر في مصر.<br><small dir=\"ltr\">Stahl 8e, p. 873</small>",
  "dosage": "المرجع بيذكر بداية <bdi dir=\"ltr\">37.5 mg</bdi> مرة يوميًا للشكل الممتد، وجرعات مقسّمة للشكل الفوري. قبل أي رفع راجع تشخيص المريض ونوع المستحضر؛ الحد مش رقم موحد لكل نشرة وحالة.<br><small dir=\"ltr\">Stahl 8e, p. 875</small>",
  "formsStrengths": "من أمثلة الشكل الممتد في المرجع كبسولات <bdi dir=\"ltr\">37.5, 75, 150 mg</bdi>. الأشكال الفورية والممتدة مش نفس جدول الجرعات.<br><small dir=\"ltr\">Stahl 8e, p. 875</small>",
  "contraindications": "المرجع بيذكر مثبطات MAO، والزرق مغلق الزاوية غير المتحكم فيه، والحساسية المعروفة.<br><small dir=\"ltr\">Stahl 8e, p. 876</small>",
  "adverseEffects": "غثيان، تعرّق، أرق أو تهدئة، مشاكل جنسية، وممكن الضغط يعلى مع زيادة الجرعة.<br><small dir=\"ltr\">Stahl 8e, p. 874</small>",
  "interactions": "مثبطات MAO: خطر متلازمة السيروتونين؛ Tramadol: خطر التشنجات؛ مضادات التخثر ومضادات الالتهاب غير الستيرويدية: احتمال زيادة النزيف.<br><small dir=\"ltr\">Stahl 8e, p. 876</small>",
  "monitoring": "راجع الضغط قبل البدء وتابعه أثناء العلاج؛ الزيادة مرتبطة بالجرعة، وده مهم خصوصًا لو الضغط مش متظبط.<br><small dir=\"ltr\">Stahl 8e, pp. 875–876</small>",
  "pearls": "ناقش أعراض الانقطاع قبل البدء واتفق على السحب التدريجي بدل الوقف المفاجئ.<br><small dir=\"ltr\">Stahl 8e, p. 876</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Efexor XR",
    "strength": "150 mg (14 cap)",
    "maker": "Pfizer - الأصلي",
    "price": 230,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Efexor XR",
    "strength": "75 mg (14 cap)",
    "maker": "Pfizer - الأصلي",
    "price": 158,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Idixor XR",
    "strength": "XR 150 mg (7 cap)",
    "maker": "International drug agency - محلي",
    "price": 41.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Idixor",
    "strength": "75 mg (7 cap)",
    "maker": "International drug agency - محلي",
    "price": 40.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Idixor XR",
    "strength": "XR 75 mg (7 cap)",
    "maker": "International drug agency - محلي",
    "price": 32.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Idixor",
    "strength": "37.5 mg (7 cap)",
    "maker": "International drug agency - محلي",
    "price": 27,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "GFR <bdi dir=\"ltr\">30–90</bdi>: قلل الجرعة <bdi dir=\"ltr\">25–50%</bdi>؛ GFR <bdi dir=\"ltr\">&lt;30</bdi>: قلل الجرعة <bdi dir=\"ltr\">50%</bdi> على الأقل أو فكّر في جرعة يوم بعد يوم<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.9, p. 775.</small>",
  "hepatic": "تقليل الجرعة <bdi dir=\"ltr\">50%</bdi> في القصور الكبدي الخفيف والمتوسط<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.2, p. 758.</small>",
  "pregnancy": "<b>الحمل:</b> تحليل تلوي 2022: الـSNRIs مش مشوّهات كبرى، لكن فينلافاكسين مرتبط بأعراض انسحاب عند المولود ونقص وزن عند الولادة ونزيف بعد الولادة<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, p. 721. <b>الرضاعة:</b> الدوا وناتج تكسيره النشط بيوصلوا للرضيع عن طريق اللبن. لو ظهر نعاس زائد أو القلق على زيادة الوزن، يتراجع الرضيع مع الطبيب؛ ده مش سبب لوقف الدوا أو الرضاعة تلقائيًا. <a href=\"https://www.ncbi.nlm.nih.gov/books/NBK501192/\">LactMed: Venlafaxine, Summary of Use During Lactation</a>; Stahl 8e, p. 877.</small>",
  "interactions3": "<ol class=\"clean-list\"><li>مثبطات MAO — متلازمة سيروتونين قاتلة.</li><li>ترامادول — خطر تشنجات.</li><li>مضادات التخثر والـNSAIDs — نزيف</li></ol><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 876؛ Maudsley 15, pp. 401, 404.</small>"
 },
 {
  "id": "med-desvenlafaxine",
  "generic": "Desvenlafaxine",
  "cat": "SNRI",
  "catLabel": "SNRI",
  "tagClass": "tag-blue",
  "pharmClass": "<span class=\"term-unit\">مثبط إعادة قبط السيروتونين والنورأدرينالين <span class=\"en-term\">SNRI</span></span>",
  "moa": "هو مستقلب نشط لـVenlafaxine وبيثبط إعادة قبط السيروتونين والنورأدرينالين.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 219; Stahl Essential 5e, printed p. 299, Fig. 7-28</small>",
  "indications": "المرجع بيسرد الاكتئاب وعدة استخدامات للقلق ضمن الاستعمالات المتداولة؛ القائمة دي مش دليل إن كل الاستعمالات مرخّصة.<br><small dir=\"ltr\">Stahl 8e, p. 219</small>",
  "dosage": "في مدخل الدوا، البداية المعتادة <bdi dir=\"ltr\">50 mg</bdi> مرة يوميًا؛ القصور الكلوي له نظام مختلف. دي جرعة المدخل، مش جرعة مثبتة لكل اضطراب قلق.<br><small dir=\"ltr\">Stahl 8e, pp. 221–222</small>",
  "formsStrengths": "أقراص ممتدة التحرر <bdi dir=\"ltr\">25, 50, 100 mg</bdi> حسب المرجع؛ توافر التركيز محليًا يحتاج تحقق.<br><small dir=\"ltr\">Stahl 8e, p. 221</small>",
  "contraindications": "مثبطات MAO، أو الزرق مغلق الزاوية غير المتحكم فيه، أو الحساسية المعروفة للدواء أو لـVenlafaxine، وفق المرجع.<br><small dir=\"ltr\">Stahl 8e, p. 222</small>",
  "adverseEffects": "غثيان، أرق أو تهدئة، تعرّق ومشاكل جنسية؛ المرجع بيذكر كمان ارتفاع الضغط ونقص الصوديوم.<br><small dir=\"ltr\">Stahl 8e, p. 220</small>",
  "interactions": "مثبطات MAO: خطر متلازمة السيروتونين. Tramadol: خطر تشنجات. مضادات التخثر أو مضادات الالتهاب غير الستيرويدية: احتمال زيادة النزيف.<br><small dir=\"ltr\">Stahl 8e, p. 221</small>",
  "monitoring": "اتأكد إن الضغط متظبط قبل البداية وتابعه أثناء العلاج؛ راجع وظيفة الكلى لأن الجرعة بتتغير مع القصور.<br><small dir=\"ltr\">Stahl 8e, pp. 222–223</small>",
  "pearls": "الشكل ممتد التحرر؛ راجع جدول الكلى الخاص بالدواء ده بدل استعارة أرقام Venlafaxine.<br><small dir=\"ltr\">Stahl 8e, pp. 221–222</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Pristiq EXT. REL.",
    "strength": "50 mg (30 tab)",
    "maker": "Pfizer - الأصلي · سعر تقريبي في الملف",
    "price": 231.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Venladex",
    "strength": "100 mg (30 tab)",
    "maker": "Marcyrl - محلي · سعر تقريبي في الملف",
    "price": 230,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Venlatrope EXT. REL.",
    "strength": "100 mg (30 tab)",
    "maker": "Eva pharma – محلي · سعر تقريبي في الملف",
    "price": 204,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Venladex",
    "strength": "50 mg (30 tab)",
    "maker": "Marcyrl - محلي · سعر تقريبي في الملف",
    "price": 160,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Venlatrope EXT. REL.",
    "strength": "50 mg (30 tab)",
    "maker": "Eva pharma – محلي · سعر تقريبي في الملف",
    "price": 159,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Pristmood SUST. REL.",
    "strength": "50 mg (20 tab)",
    "maker": "medizen - محلي · سعر تقريبي في الملف",
    "price": 82,
    "originator": false,
    "lowest": false
   }
  ],
  "hepatic": "خفض الجرعة ٥٠٪ في القصور الكبدي الخفيف والمتوسط<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Table 8.2, p. 758</b>.</small>",
  "renal": "نصف العمر بيطول والدواء بيتراكم مع انخفاض الترشيح الكلوي؛ جدول المرجع فيه تعديل للجرعة حسب معدل الترشيح.<br><small dir=\"ltr\">Maudsley 15e, Table 8.9, p. 772</small>",
  "pregnancy": "مفيش دراسات مضبوطة في الحوامل. اتسجلت مضاعفات عند مواليد اتعرضوا لـSSRIs أو SNRIs قرب الولادة؛ القرار بيوازن مخاطر العلاج وعدم العلاج.<br><small dir=\"ltr\">Stahl 8e, pp. 222–223</small>",
  "interactions3": "مثبطات MAO: خطر متلازمة السيروتونين. Tramadol: خطر التشنجات يزيد. مضادات التخثر أو NSAIDs: خطر النزيف ممكن يزيد.<br><small dir=\"ltr\">Stahl 8e, p. 221</small>"
 },
 {
  "id": "med-duloxetine",
  "generic": "Duloxetine",
  "cat": "SNRI",
  "catLabel": "SNRI",
  "tagClass": "tag-blue",
  "pharmClass": "<span class=\"term-unit\">مثبط إعادة قبط السيروتونين والنورأدرينالين <span class=\"en-term\">SNRI</span></span>",
  "moa": "بيثبط إعادة قبط السيروتونين والنورأدرينالين؛ الآلية الدقيقة لأثره المضاد للقلق في البشر مش معروفة.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 277; <a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7db112de-473a-4407-bc1c-35d0ab748700\">Stahl Essential 5e, p. 299, Fig. 7-29; Cymbalta US label §§12.1–12.2</a></small>",
  "indications": "المرجع بيذكر القلق العام، والاكتئاب، وعدة حالات ألم منها ألم الاعتلال العصبي السكري. اختيار الدوا يتبني على التشخيص مش وجود ألم لوحده.<br><small dir=\"ltr\">Stahl 8e, p. 277</small>",
  "dosage": "في القلق العام، المرجع بيذكر <bdi dir=\"ltr\">60 mg</bdi> مرة يوميًا كبداية في المدخل، وحدًا معتادًا <bdi dir=\"ltr\">120 mg/day</bdi>. وجود سقف في المرجع مش معناه إن كل مريض محتاج يوصل له.<br><small dir=\"ltr\">Stahl 8e, p. 279</small>",
  "formsStrengths": "كبسولات <bdi dir=\"ltr\">20, 30, 40, 60 mg</bdi> حسب المرجع؛ دي مش قائمة توافر مصرية.<br><small dir=\"ltr\">Stahl 8e, p. 279</small>",
  "contraindications": "المرجع بيذكر مثبطات MAO وThioridazine والزرق مغلق الزاوية غير المتحكم فيه والاستخدام المكثف للكحول والحساسية المعروفة. القصور الكبدي مذكور في نفس الصفحة تحت الفئات الخاصة.<br><small dir=\"ltr\">Stahl 8e, p. 281</small>",
  "adverseEffects": "غثيان وجفاف فم وإمساك، أرق أو تهدئة، ومشاكل جنسية. ممكن كمان يحصل تعرّق أو ارتفاع في الضغط.<br><small dir=\"ltr\">Stahl 8e, p. 278</small>",
  "interactions": "مثبطات MAO: خطر متلازمة السيروتونين؛ مضادات التخثر أو مضادات الالتهاب غير الستيرويدية: احتمال زيادة النزيف. مستويات مضادات الاكتئاب ثلاثية الحلقات ممكن تعلى.<br><small dir=\"ltr\">Stahl 8e, p. 280</small>",
  "monitoring": "تابع الضغط والتنشيط والأفكار الانتحارية عند البدء؛ لو ظهر يرقان أو دليل واضح على خلل كبدي، المرجع بينصح بإيقاف الدوا.<br><small dir=\"ltr\">Stahl 8e, pp. 280–281</small>",
  "pearls": "راجع الكبد والكلى قبل اختيار الجرعة: المرجع ما بيوصيش باستخدامه مع قصور كلوي شديد أو في الغسيل، وبيذكر عدم استخدامه في القصور الكبدي.<br><small dir=\"ltr\">Stahl 8e, p. 281</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Cymbalta",
    "strength": "60 mg (28 cap)",
    "maker": "Eli Lilly - الأصلي",
    "price": 544,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Cymbalta",
    "strength": "30 mg (28 cap)",
    "maker": "Eli Lilly - الأصلي",
    "price": 399,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Cymbatex",
    "strength": "60 mg (30 cap)",
    "maker": "Eva - محلي",
    "price": 295.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Cymbatex",
    "strength": "30 mg (30 cap)",
    "maker": "Eva - محلي",
    "price": 228,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Duloxeprin",
    "strength": "60 mg (28 cap)",
    "maker": "FPI - محلي",
    "price": 214,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Duloxeprin",
    "strength": "30 mg (28 cap)",
    "maker": "FPI - محلي",
    "price": 180,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "مفيش تعديل لو GFR أكبر من <bdi dir=\"ltr\">30</bdi>؛ وممنوع لو GFR أقل من <bdi dir=\"ltr\">30</bdi> لأنه بيتراكم في مرض الكلى المزمن<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.9, p. 773. — وStahl بيقول: مفيش تعديل في الخفيف إلى المتوسط، ومش موصى بيه في القصور الشديد أو الغسيل الكلوي — Stahl 8e, p. 281. ده متفق مع Maudsley في الاتجاه.</small>",
  "hepatic": "ممنوع في القصور الكبدي — التصفية بتقل بشكل واضح حتى في القصور الخفيف، واتسجل فشل كبدي<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.2, p. 757.</small>",
  "pregnancy": "<b>الحمل:</b> دراسة كوهورت كبيرة لقت زيادة صغيرة في خطر نزيف ما بعد الولادة، والـSNRIs عمومًا مش مشوّهات كبرى<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, p. 721. <b>الرضاعة:</b> بيتفرز في اللبن؛ مراقبة الطفل ووقف الرضاعة أو الدوا لو ظهر تهيّج أو تهدئة — Stahl 8e, pp. 281–282.</small>",
  "interactions3": "<ol class=\"clean-list\"><li>مثبطات MAO — متلازمة سيروتونين.</li><li>مضادات التخثر والـNSAIDs — نزيف.</li><li>فلوفوكسامين ومثبطات CYP1A2 — بترفع مستوى الدولوكستين؛ ودولوكستين مثبط متوسط لـ CYP2D6 فبيرفع مستويات ثلاثية الحلقات</li></ol><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 280؛ Maudsley 15, p. 401.</small>"
 },
 {
  "id": "med-clonazepam",
  "generic": "Clonazepam",
  "cat": "Benzo",
  "catLabel": "Benzodiazepine",
  "tagClass": "tag-danger",
  "pharmClass": "<span class=\"term-unit\">بنزوديازيبين <span class=\"en-term\">Benzodiazepine</span></span>",
  "moa": "بنزوديازيبين بيقوّي أثر جابا المثبّط عند مستقبل جابا-أ.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 173; <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC3321276/\">Vinkers &amp; Olivier 2012, §4.2.1, DOI 10.1155/2012/416864</a></small><p>تأثير الدوا على دوائر الخوف تفسير مقترح في المرجع؛ مش دليل إن نفس المسار وحده بيفسر التحسن. <span class=\"l02-grade\">فرضية سائدة</span><br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 173; Vinkers & Olivier 2012, §4.2.1, DOI 10.1155/2012/416864</small></p>",
  "indications": "المرجع بيذكر الهلع مع أو من غير رهاب الساحة، وبعض اضطرابات التشنجات. دي استعمالات مختلفة، وما ينفعش تنقل جرعات واحدة للتانية.<br><small dir=\"ltr\">Stahl 8e, pp. 173–174</small>",
  "dosage": "جرعة الهلع مش هي جرعة علاج التشنجات. المرجع بيعرض بداية منخفضة وتدرج حسب التحمل لكل استعمال؛ وفي القصور الكبدي أو الكلوي لازم تراجع قسم الفئات الخاصة.<br><small dir=\"ltr\">Stahl 8e, pp. 174, 176</small>",
  "formsStrengths": "المرجع بيذكر أقراص <bdi dir=\"ltr\">0.5, 1, 2 mg</bdi> وأشكال بتذوب في الفم؛ دي مش قائمة توافر مصري.<br><small dir=\"ltr\">Stahl 8e, p. 174</small>",
  "contraindications": "المرجع بيذكر الزرق مغلق الزاوية، مرض الكبد الشديد، والحساسية المعروفة.<br><small dir=\"ltr\">Stahl 8e, p. 176</small>",
  "adverseEffects": "نعاس ودوخة وترنّح وضعف الذاكرة؛ والاعتماد ممكن يحصل مع الاستمرار.<br><small dir=\"ltr\">Stahl 8e, pp. 174–176</small>",
  "interactions": "الأفيونات مع البنزوديازيبينات ممكن تسبب كبح التنفس والوفاة. مثبطات الجهاز العصبي تزود التهدئة، والجمع مع Valproate ممكن يرتبط بحالة غياب.<br><small dir=\"ltr\">Stahl 8e, pp. 175–176</small>",
  "monitoring": "راجع ضرورة الاستمرار دوريًا، وتابع النعاس والتنفس خصوصًا لو فيه مثبطات تانية للجهاز العصبي.<br><small dir=\"ltr\">Stahl 8e, pp. 174–176</small>",
  "pearls": "لو فيه اعتماد، ما توقفش الدوا فجأة؛ راجع خطة السحب بدل ما تطبّق مدة أو جرعة ثابتة على كل الناس.<br><small dir=\"ltr\">Stahl 8e, p. 175</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Rivotril",
    "strength": "2.5 mg/ml Oral Drops (10 ml)",
    "maker": "Roche - الأصلي",
    "price": 87,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Apetryl",
    "strength": "0.5 mg (50 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 45,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Apetryl",
    "strength": "2 mg (30 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 45,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "Stahl بيوصي بخفض الجرعة في القصور الكلوي، بينما جدول Maudsley ما بيفرضش تعديل ثابت وبيوصي بالبداية المنخفضة مع متابعة التهدئة لو الاستخدام طويل. ما تدمجش الحكمين في جرعة واحدة.<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15e, Table 8.11, p. 776; Stahl 8e, p. 176</small>",
  "hepatic": "Stahl بيحط مرض الكبد الشديد ضمن الموانع وبيوصي بخفض الجرعة في القصور الكبدي. Maudsley بيفصل بين البنزوديازيبينات في المرض الكبدي؛ ده مش معناه إن الباقي آمن تلقائيًا.<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 176; Maudsley 15e, Table 8.5, p. 760</small>",
  "pregnancy": "<b>الحمل:</b> البنزوديازيبينات مرتبطة بزيادة خطر تشوهات (خصوصًا شق الشفة/الحنك في دراسات، ما اتأكدش في غيرها) ومتلازمة الطفل المتراخي في التلث التالت؛ كلونازيبام مش موصى بيه عمومًا لعلاج القلق في الحمل وخصوصًا التلث الأول، ولو اتوقف يتوقف بالتدريج<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, p. 726؛ Stahl 8e, p. 176. <b>الرضاعة:</b> بيتفرز في اللبن، واتسجلت تأثيرات على الطفل: صعوبة رضاعة وتهدئة ونقص وزن — Stahl 8e, p. 176.</small>",
  "interactions3": "مع الأفيونات، نشرة Klonopin فيها تحذير من التهدئة الشديدة والكبح التنفسي؛ ومع الكحول أو مهدئات تانية راجع التثبيط الإضافي. احتمال حالة غياب مع Valproate يخص سياق الصرع في المدخل.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfa0d79a-843c-4b88-95a1-e9511d649ca1\">Klonopin US label, Boxed Warning; Drug Interactions; Stahl 8e, pp. 175–176</a></small>"
 },
 {
  "id": "med-alprazolam",
  "generic": "Alprazolam",
  "cat": "Benzo",
  "catLabel": "Benzodiazepine",
  "tagClass": "tag-danger",
  "pharmClass": "<span class=\"term-unit\">بنزوديازيبين <span class=\"en-term\">Benzodiazepine</span></span>",
  "moa": "بنزوديازيبين بيقوّي أثر جابا المثبّط عند مستقبل جابا-أ.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 11; <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC3321276/\">Vinkers &amp; Olivier 2012, §4.2.1, DOI 10.1155/2012/416864</a></small>",
  "indications": "المرجع بيفرّق بين استخدام الشكل الفوري في القلق العام، واستخدام الفوري أو الممتد في الهلع.<br><small dir=\"ltr\">Stahl 8e, p. 11</small>",
  "dosage": "الجرعة بتختلف بين القلق والهلع وبين الفوري والممتد. راجع جدول المستحضر المقصود، واستخدم أقل جرعة فعّالة لأقصر مدة ممكنة.<br><small dir=\"ltr\">Stahl 8e, pp. 12–14</small>",
  "formsStrengths": "من الأقراص الفورية في المرجع <bdi dir=\"ltr\">0.25, 0.5, 1, 2 mg</bdi>؛ للممتد تركيزات واستعمال مختلف.<br><small dir=\"ltr\">Stahl 8e, p. 12</small>",
  "contraindications": "المرجع بيذكر الزرق مغلق الزاوية، والجمع مع Ketoconazole أو Itraconazole، والحساسية المعروفة.<br><small dir=\"ltr\">Stahl 8e, p. 14</small>",
  "adverseEffects": "نعاس ودوخة وترنّح ونسيان؛ مع الاستمرار ممكن يحصل تحمّل واعتماد.<br><small dir=\"ltr\">Stahl 8e, pp. 12–13</small>",
  "interactions": "الأفيونات ممكن تزود خطر كبح التنفس والوفاة. مثبطات CYP3A4 ممكن ترفع مستوى الدوا، والكحول ومثبطات الجهاز العصبي ممكن تزود التهدئة.<br><small dir=\"ltr\">Stahl 8e, p. 13</small>",
  "monitoring": "تابع التهدئة والتنفس لو فيه أدوية مثبطة تانية، وراجع خطر الاعتماد خصوصًا مع الاستعمال الممتد أو وجود تاريخ تعاطي.<br><small dir=\"ltr\">Stahl 8e, pp. 13–14</small>",
  "pearls": "الإيقاف المفاجئ ممكن يسبب انسحاب، وفي حالات نادرة تشنجات. السحب التدريجي جزء من الخطة.<br><small dir=\"ltr\">Stahl 8e, p. 13</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Xanax",
    "strength": "0.5 mg (100 tab)",
    "maker": "Pfizer - الأصلي",
    "price": 195,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Restolam",
    "strength": "1 mg (30 tab)",
    "maker": "Amoun - محلي",
    "price": 63,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Restolam",
    "strength": "0.5 mg (30 tab)",
    "maker": "Amoun - محلي",
    "price": 36,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Restolam",
    "strength": "0.25 mg (30 tab)",
    "maker": "Amoun - محلي",
    "price": 30,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Zolam",
    "strength": "0.5 mg (10 tab)",
    "maker": "CID - محلي",
    "price": 12,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Zolam",
    "strength": "0.25 mg (10 tab)",
    "maker": "CID - محلي",
    "price": 10,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "يُستخدم بحذر في القصور الكلوي<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 14.</small>",
  "hepatic": "ابدأ بجرعة أقل: <bdi dir=\"ltr\">0.5–0.75</bdi> مجم/يوم على <bdi dir=\"ltr\">2–3</bdi> جرعات<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 14.</small>",
  "pregnancy": "<b>الحمل:</b> نفس تحذير البنزوديازيبينات: خطر تشوهات محتمل، ومش موصى بيه عمومًا في الحمل وخصوصًا التلث الأول، والإيقاف بالتدريج<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, p. 726؛ Stahl 8e, p. 14. <b>الرضاعة:</b> بيتفرز في اللبن واتسجلت تأثيرات على الطفل (صعوبة رضاعة، تهدئة، نقص وزن) — Stahl 8e, p. 14.</small>",
  "interactions3": "<ol class=\"clean-list\"><li>الأفيونات — تحذير صندوقي بتثبيط تنفسي وموت.</li><li>مثبطات CYP3A4 (نيفازودون، فلوفوكسامين، فلوكستين، وحتى عصير الجريب فروت) — بتقلل تصفية الألبرازولام وترفع مستواه، والجرعة بتنزل.</li><li>الكحول ومثبطات الجهاز العصبي المركزي — تهدئة إضافية</li></ol><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 13.</small>"
 },
 {
  "id": "med-diazepam",
  "generic": "Diazepam",
  "cat": "Benzo",
  "catLabel": "Benzodiazepine",
  "tagClass": "tag-danger",
  "pharmClass": "<span class=\"term-unit\">بنزوديازيبين <span class=\"en-term\">Benzodiazepine</span></span>",
  "moa": "بنزوديازيبين بيقوّي أثر جابا المثبّط عند مستقبل جابا-أ.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 243; <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC3321276/\">Vinkers &amp; Olivier 2012, §4.2.1, DOI 10.1155/2012/416864</a></small>",
  "indications": "المرجع بيذكر القلق قصير المدى، ومجالات تانية زي انسحاب الكحول وبعض حالات التشنجات. اختلاف الحالة يغيّر الجرعة والطريق والمتابعة.<br><small dir=\"ltr\">Stahl 8e, pp. 243–244</small>",
  "dosage": "جرعة الفموي للقلق مش نفسها جرعة الحقن أو انسحاب الكحول. راجع الجرعة حسب الاستعمال والمستحضر؛ القصور الكبدي أو الكلوي له بند منفصل.<br><small dir=\"ltr\">Stahl 8e, pp. 244, 246</small>",
  "formsStrengths": "في المرجع أقراص <bdi dir=\"ltr\">2, 5, 10 mg</bdi> وأشكال حقن ومحلول؛ وجود الشكل في المرجع مش دليل إنه متاح في مصر.<br><small dir=\"ltr\">Stahl 8e, p. 244</small>",
  "contraindications": "المرجع بيذكر الوهن العضلي الوبيل، القصور التنفسي الشديد، القصور الكبدي الشديد، انقطاع النفس أثناء النوم، والزرق مغلق الزاوية والحساسية المعروفة.<br><small dir=\"ltr\">Stahl 8e, p. 246</small>",
  "adverseEffects": "نعاس ودوخة وترنّح وضعف الذاكرة.<br><small dir=\"ltr\">Stahl 8e, p. 244</small>",
  "interactions": "الأفيونات مع الدوا ممكن تزود كبح التنفس وخطر الوفاة؛ Cimetidine ممكن يقلل تصفيته؛ ومثبطات الجهاز العصبي بتزود التثبيط.<br><small dir=\"ltr\">Stahl 8e, pp. 245–246</small>",
  "monitoring": "تابع النعاس والتنفس حسب عوامل الخطر، خصوصًا عند الجمع مع مثبطات الجهاز العصبي.<br><small dir=\"ltr\">Stahl 8e, pp. 245–246</small>",
  "pearls": "ما توقفش الدوا فجأة بعد الاستعمال المستمر؛ المرجع بيذكر خطر الانسحاب وبيوصي بالتدرج.<br><small dir=\"ltr\">Stahl 8e, p. 245</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Neuril",
    "strength": "10 mg/2ml (5 Amp)",
    "maker": "",
    "price": 40,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Epival",
    "strength": "10 mg/2ml (3 Amp)",
    "maker": "",
    "price": 15,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Neuril",
    "strength": "5 mg (20 tab)",
    "maker": "Memphis",
    "price": 15,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Epival",
    "strength": "10 mg (20 tab)",
    "maker": "",
    "price": 11,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Neuril",
    "strength": "2 mg (10 tab)",
    "maker": "Memphis",
    "price": 5.75,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "أقل من <bdi dir=\"ltr\">0.5%</bdi> بيتخرج زي ما هو؛ GFR <bdi dir=\"ltr\">20–50</bdi>: جرعة عادية؛ GFR أقل من <bdi dir=\"ltr\">20</bdi>: جرعات صغيرة وتدرّج حسب الاستجابة، لأن المستقلبات النشطة طويلة المفعول بتتراكم — راقب التهدئة الزائدة والاعتلال الدماغي<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.11, p. 776.</small>",
  "hepatic": "نشرة Valium الأمريكية للأقراص بتذكر نص الجرعة الموصى بيها في القصور الخفيف أو المتوسط، وإنه مش موصى بيه في الشديد. Stahl بيدرج القصور الكبدي الشديد ضمن الموانع. جرعة بدء كبار السن في النشرة بند منفصل.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=260e2041-2bb3-482f-850e-b5d47a7bdbe6\">Valium US label, §§2.2, 8.6; Stahl 8e, p. 246</a></small>",
  "pregnancy": "<b>الحمل:</b> بنزوديازيبين طويل المفعول بمستقلبات نشطة، وخطر التشوهات ومتلازمة الطفل المتراخي مع التلث التالت؛ مش موصى بيه عمومًا في الحمل<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, pp. 726, 760؛ Stahl 8e, p. 246. <b>الرضاعة:</b> بيتفرز في اللبن واتسجلت تهدئة وصعوبة رضاعة ونقص وزن — Stahl 8e, p. 246.</small>",
  "interactions3": "الأفيونات تزود خطر التهدئة الشديدة والكبح التنفسي. الكحول ومهدئات تانية ممكن يزودوا التأثير، وCimetidine ممكن يقلل تصفية Diazepam.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=260e2041-2bb3-482f-850e-b5d47a7bdbe6\">Valium US label, Boxed Warning; Stahl 8e, pp. 245–246</a></small>"
 },
 {
  "id": "med-bromazepam",
  "generic": "Bromazepam",
  "cat": "Benzo",
  "catLabel": "Benzodiazepine",
  "tagClass": "tag-danger",
  "pharmClass": "<span class=\"term-unit\">بنزوديازيبين <span class=\"en-term\">Benzodiazepine</span></span>",
  "moa": "بنزوديازيبين بيقوّي أثر جابا المثبّط عند مستقبل جابا-أ.<br><small class=\"l02-src\" dir=\"ltr\">Lexotan HPRA SmPC §5.1; <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC3321276/\">Vinkers &amp; Olivier 2012, §4.2.1, DOI 10.1155/2012/416864</a></small>",
  "indications": "حسب النشرة الأيرلندية، علاج القلق لفترة قصيرة لما يكون شديد أو معطّل. ده مش بيان للترخيص المصري.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">Lexotan SmPC, §4.1</a></small>",
  "dosage": "النشرة بتفرّق بين التدرج في الرعاية العادية والظروف الاستثنائية في المستشفى. خليك مع أقل جرعة فعالة وراجع احتياطات الكلى والكبد في النشرة.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">Lexotan SmPC, §4.2</a></small>",
  "formsStrengths": "المستحضر اللي اتراجع هنا هو Lexotan <bdi dir=\"ltr\">3 mg</bdi>. ما نستنتجش منه إن كل التركيزات موجودة في مصر.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">Lexotan SmPC, §§1–2</a></small>",
  "contraindications": "النشرة بتذكر الوهن العضلي الوبيل، القصور التنفسي الشديد، انقطاع النفس أثناء النوم، القصور الكبدي الشديد والحساسية المعروفة.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">Lexotan SmPC, §4.3</a></small>",
  "adverseEffects": "ممكن يحصل نعاس أو دوخة أو ترنّح أو ضعف ذاكرة حسب النشرة.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">Lexotan SmPC, §4.8</a></small>",
  "interactions": "Fluvoxamine بيزود التعرّض للدوا، وCimetidine بيقلل التصفية. الكحول والأفيونات ومثبطات الجهاز العصبي ممكن تزود التهدئة والكبح التنفسي.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">Lexotan SmPC, §4.5</a></small>",
  "monitoring": "راجع الاستعمال بانتظام وخد بالك من الاعتماد وأعراض الارتداد؛ النشرة بتنصح بالسحب التدريجي.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">Lexotan SmPC, §§4.2, 4.4</a></small>",
  "pearls": "النشرة بتحذّر من ضعف الانتباه والتناسق، خصوصًا مع الكحول؛ ناقش القيادة مع المريض.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">Lexotan SmPC, §4.7</a></small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Calmepam",
    "strength": "1.5 mg (30 tab)",
    "maker": "",
    "price": 30,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Calmepam",
    "strength": "3 mg (20 tab)",
    "maker": "",
    "price": 24,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Amribromazepam",
    "strength": "3 mg (30 tab)",
    "maker": "",
    "price": 12,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Amribromazepam",
    "strength": "1.5 mg (30 tab)",
    "maker": "",
    "price": 10.5,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "النشرة بتنصح بأقل جرعة ممكنة في القصور الخفيف أو المتوسط؛ مفيش دراسة حرائك دوائية مخصصة لمرضى القصور الكلوي.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">HPRA, Lexotan SmPC, §§4.2, 5.2</a></small>",
  "hepatic": "ممنوع في القصور الكبدي الشديد حسب النشرة؛ في القصور الخفيف أو المتوسط، النشرة بتنصح بأقل جرعة ممكنة.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">HPRA, Lexotan SmPC, §§4.2–4.3</a></small>",
  "pregnancy": "مفيش بيانات إكلينيكية خاصة بالدواء نفسه في الحمل؛ التعرض قرب الولادة ممكن يصاحبه ارتخاء أو أعراض انسحاب عند المولود. الرضاعة مش موصى بيها أثناء العلاج حسب النشرة.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">HPRA, Lexotan SmPC, §4.6</a></small>",
  "interactions3": "الأفيونات والكحول ومثبطات الجهاز العصبي: ممكن يزودوا التهدئة والكبح التنفسي. Fluvoxamine: بيزود التعرض للدواء. Cimetidine: بيقلل التصفية وممكن يطوّل نصف العمر.<br><small dir=\"ltr\"><a href=\"https://assets.hpra.ie/products/Human/30762/Licence_PA2239-008-002_03072025152535.pdf\">HPRA, Lexotan SmPC, §4.5</a></small>"
 },
 {
  "id": "med-lorazepam",
  "generic": "Lorazepam",
  "cat": "Benzo",
  "catLabel": "Benzodiazepine",
  "tagClass": "tag-danger",
  "pharmClass": "<span class=\"term-unit\">بنزوديازيبين <span class=\"en-term\">Benzodiazepine</span></span>",
  "moa": "بنزوديازيبين بيقوّي أثر جابا المثبّط عند مستقبل جابا-أ.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 451; <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC3321276/\">Vinkers &amp; Olivier 2012, §4.2.1, DOI 10.1155/2012/416864</a></small>",
  "indications": "المرجع بيذكر القلق للشكل الفموي، واستعمالات مختلفة للحقن زي العلاج الأولي للحالة الصرعية.<br><small dir=\"ltr\">Stahl 8e, p. 451</small>",
  "dosage": "جرعة الحقن مش نفس جدول أقراص القلق. راجع جدول كل طريق، مع تعديل الخطة حسب وظيفة الكبد والكلى.<br><small dir=\"ltr\">Stahl 8e, pp. 452, 454</small>",
  "formsStrengths": "المرجع بيذكر أقراص <bdi dir=\"ltr\">0.5, 1, 2 mg</bdi> وبيفرقها عن السائل والحقن.<br><small dir=\"ltr\">Stahl 8e, p. 452</small>",
  "contraindications": "المرجع بيذكر الحساسية المعروفة والزرق مغلق الزاوية، وبيخص الحقن بتحذير في انقطاع النفس أثناء النوم.<br><small dir=\"ltr\">Stahl 8e, p. 454</small>",
  "adverseEffects": "نعاس ودوخة وترنّح، وممكن يحصل ضعف ذاكرة.<br><small dir=\"ltr\">Stahl 8e, p. 452</small>",
  "interactions": "الأفيونات بتزود خطر كبح التنفس؛ Valproate وProbenecid ممكن يقللوا التصفية ويرفعوا مستوى الدوا.<br><small dir=\"ltr\">Stahl 8e, p. 453</small>",
  "monitoring": "لو الجمع مع الأفيونات مالوش بديل، المرجع بينصح بأقل جرعة وأقصر مدة ممكنتين حسب الحالة، مع الانتباه للتهدئة والتنفس.<br><small dir=\"ltr\">Stahl 8e, p. 453</small>",
  "pearls": "في بعض حالات مرض الكبد، Lorazepam ممكن يكون اختيار مفضل بسبب قصر نصف العمر وعدم وجود مستقلبات فعالة؛ الحذر وتعديل الجرعة لسه مهمين.<br><small dir=\"ltr\">Stahl 8e, p. 454</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [],
  "hepatic": "عمر نصفي قصير بدون مستقلبات فعالة؛ جرعات صغيرة وبحذر في المرض الشديد لأن المهدئات ممكن تحفّز اعتلال الدماغ الكبدي<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Table 8.5, p. 761</b>.</small>",
  "renal": "أقل من ١٪ بيتخرج زي ما هو في البول، فالجرعة زي الوظيفة الكلوية الطبيعية، لكن حسب الاستجابة لأن فيه ناس بتحتاج جرعة أقل؛ راقب النعاس الزائد<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Table 8.11, p. 777</b>.</small>",
  "pregnancy": "مش موصى بيه عمومًا لعلاج القلق في الحمل، خصوصًا التلت الأول. التعرض للبنزوديازيبينات قرب الولادة ممكن يصاحبه انسحاب عند المولود، واتسجل ارتخاء عند بعض المواليد.<br><small dir=\"ltr\">Stahl 8e, p. 454</small>",
  "interactions3": "الأفيونات: خطر كبح التنفس والوفاة. الكحول ومثبطات الجهاز العصبي التانية: ممكن يزودوا التثبيط. Valproate أو Probenecid: ممكن يقللوا التصفية ويرفعوا مستوى الدواء.<br><small dir=\"ltr\">Stahl 8e, p. 453</small>"
 },
 {
  "id": "med-pregabalin",
  "generic": "Pregabalin",
  "cat": "Alpha2Delta",
  "catLabel": "Alpha-2-Delta Ligand",
  "tagClass": "tag-purple",
  "pharmClass": "<span class=\"term-unit\">رابط ألفا-اتنين دلتا <span class=\"en-term\">Alpha-2-Delta Ligand</span></span>",
  "moa": "بيرتبط بالوحدة الفرعية ألفا-اتنين دلتا في قنوات الكالسيوم المعتمدة على الجهد.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 675; <a href=\"https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021446s047lbl.pdf\">Stahl Essential 5e, printed p. 397, Fig. 9-15; FDA Lyrica label §12.1</a></small>",
  "indications": "النشرة البريطانية بتذكر القلق العام عند البالغين؛ الاستعمال والترخيص في مصر يتراجعوا منفصل.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/738/smpc\">Pregabalin SmPC, §4.1</a></small>",
  "dosage": "في القلق العام النشرة البريطانية بتذكر بداية <bdi dir=\"ltr\">150 mg/day</bdi>، وتتدرج حسب الاستجابة والتحمل إلى حد <bdi dir=\"ltr\">600 mg/day</bdi>؛ القصور الكلوي له جدول منفصل.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/738/smpc\">Pregabalin SmPC, §4.2</a></small>",
  "formsStrengths": "المرجع بيفرق بين الكبسولات والمحلول والأقراص الممتدة. الأشكال مش بدائل جرعة بجرعة من غير مراجعة.<br><small dir=\"ltr\">Stahl 8e, p. 676</small>",
  "contraindications": "الحساسية للمادة الفعالة أو لأي مكوّن في المستحضر مانع حسب النشرة البريطانية.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/738/smpc\">Pregabalin SmPC, §4.3</a></small>",
  "adverseEffects": "نعاس ودوخة وترنّح؛ وممكن تتأثر الذاكرة والانتباه.<br><small dir=\"ltr\">Stahl 8e, p. 676</small>",
  "interactions": "الأفيونات والبنزوديازيبينات والكحول ممكن تزود التهدئة وكبح التنفس، حتى لو التداخل مش من تغيير تركيز الدوا.<br><small dir=\"ltr\">Stahl 8e, p. 677</small>",
  "monitoring": "راجع وظيفة الكلى قبل الاختيار وتابع النعاس والتنفس، خصوصًا مع مثبطات الجهاز العصبي أو عوامل خطر تنفسية.<br><small dir=\"ltr\">Stahl 8e, p. 677</small>",
  "pearls": "لو هتوقفه، النشرة بتوصي بالسحب التدريجي؛ ما تخلطش بين جدول السحب وتعديل جرعة القصور الكلوي.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/738/smpc\">Pregabalin SmPC, §4.2</a></small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Lyrica",
    "strength": "150 mg (20 caps)",
    "maker": "",
    "price": 300,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Lyrica",
    "strength": "300 mg (10 caps)",
    "maker": "",
    "price": 298,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Kemirica",
    "strength": "150 mg (30 caps)",
    "maker": "",
    "price": 243,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Lyrica",
    "strength": "75 mg (20 caps)",
    "maker": "",
    "price": 232,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Lyrica",
    "strength": "50 mg (20 caps)",
    "maker": "",
    "price": 210,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Kemirica",
    "strength": "200 mg (30 caps)",
    "maker": "",
    "price": 195,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Kemirica",
    "strength": "300 mg (10 caps)",
    "maker": "",
    "price": 106,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Kemirica",
    "strength": "100 mg (30 caps)",
    "maker": "",
    "price": 105,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Kemirica",
    "strength": "75 mg (30 caps)",
    "maker": "",
    "price": 96,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Kemirica",
    "strength": "50 mg (30 caps)",
    "maker": "",
    "price": 87,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Kemirica",
    "strength": "25 mg (30 caps)",
    "maker": "",
    "price": 69,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "Maudsley بيقول إن التوصيات بتختلف. النشرة البريطانية للمستحضر المذكور بتربط الجدول بتصفية الكرياتينين، وفي الغسيل لها جرعة إضافية حسب الجدول؛ ما تستبدلش الجدول برقم ترشيح من غير ما تطابق الوحدة.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/738/smpc\">Maudsley 15e, Table 8.11, p. 777; Pregabalin UK SmPC, §4.2, Table 1</a></small>",
  "hepatic": "مش بيتأيض في الكبد وبيتخرج كلويًا، فمفيش تعديل جرعة مطلوب في القصور الكبدي؛ حالات نادرة سُمّية كبدية اتسجلت<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.6, p. 761.</small>",
  "pregnancy": "النشرة البريطانية بتذكر إشارة رصدية لتشوهات كبرى بعد التعرض في أول تلت من الحمل. اختلاف النتائج بين المجموعات مش دليل إن الدوا هو السبب. النشرة بتقول ما يُستخدمش إلا لو فيه ضرورة واضحة وفايدة الأم ترجح الخطر المحتمل على الجنين. Pregabalin بيخرج في لبن البشر؛ أثره على الرضيع غير معروف، والقرار يوازن فايدة الرضاعة والعلاج.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/738/smpc\">Pregabalin UK SmPC, §§4.6, 5.2; Maudsley 15e, pp. 724–725</a></small>",
  "interactions3": "مع الأفيونات أو مهدئات الجهاز العصبي التانية، راجع خطر كبح التنفس. النشرة بتذكر زيادة أثر Oxycodone على الإدراك والحركة، وتضخيم أثر الكحول وLorazepam؛ ده تداخل تأثيرات حتى لو مستويات الأدوية ما اتغيرتش.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/738/smpc\">Pregabalin UK SmPC, §§4.4–4.5; Stahl 8e, p. 677</a></small>"
 },
 {
  "id": "med-gabapentin",
  "generic": "Gabapentin",
  "cat": "Alpha2Delta",
  "catLabel": "Alpha-2-Delta Ligand",
  "tagClass": "tag-purple",
  "pharmClass": "<span class=\"term-unit\">رابط ألفا-اتنين دلتا <span class=\"en-term\">Alpha-2-Delta Ligand</span></span>",
  "moa": "بيرتبط بالوحدة الفرعية ألفا-اتنين دلتا في قنوات الكالسيوم المعتمدة على الجهد.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 345; Stahl Essential 5e, printed p. 397, Fig. 9-15</small>",
  "indications": "المرجع بيذكر بعض أنواع التشنجات والألم بعد الحزام الناري، وأشكالًا مخصوصة لاستعمالات تانية. ده مش إثبات إنه خط أول للقلق.<br><small dir=\"ltr\">Stahl 8e, p. 345</small>",
  "dosage": "جدول الجرعة اللي في المرجع بيتغير حسب الاستعمال والشكل والكلية. ما تستخدمش جرعة الألم كأنها جرعة متفق عليها للقلق.<br><small dir=\"ltr\">Stahl 8e, pp. 346, 348</small>",
  "formsStrengths": "المرجع بيذكر كبسولات وأقراص فورية وممتدة ومحلول؛ راجع الشكل نفسه قبل قراءة جدول الجرعة.<br><small dir=\"ltr\">Stahl 8e, p. 346</small>",
  "contraindications": "المرجع بيذكر الحساسية المعروفة لـGabapentin أو Pregabalin.<br><small dir=\"ltr\">Stahl 8e, p. 347</small>",
  "adverseEffects": "نعاس ودوخة وترنّح وتورم الأطراف ممكن يحصلوا.<br><small dir=\"ltr\">Stahl 8e, p. 346</small>",
  "interactions": "مضادات الحموضة ممكن تقلل الامتصاص. الأفيونات ومثبطات الجهاز العصبي ممكن تزود خطر كبح التنفس.<br><small dir=\"ltr\">Stahl 8e, p. 347</small>",
  "monitoring": "راجع وظيفة الكلى، وتابع النعاس والتنفس لو فيه أفيون أو عامل خطر تنفسي.<br><small dir=\"ltr\">Stahl 8e, pp. 347–348</small>",
  "pearls": "مستحضرات التحرر المختلفة لها جداول منفصلة؛ ما تنقلش جرعة الشكل الفوري لأي ممتد تلقائيًا.<br><small dir=\"ltr\">Stahl 8e, pp. 346, 348</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [],
  "hepatic": "بيتخرج كلويًا في الأساس، وفيه حالات نادرة لسمية كبدية<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Table 8.5, p. 761</b>.</small>",
  "renal": "بيتطرح من الكلى من غير تغيير، والتصفية بتقل مع القصور الكلوي. لو الجرعة ما اتعدلتش ممكن يحصل تراكم وسمية.<br><small dir=\"ltr\">Maudsley 15e, Table 8.11, p. 776</small>",
  "pregnancy": "مفيش دراسات مضبوطة في الحوامل في المرجع ده. السمية النمائية المذكورة من دراسات حيوانية، مش من تجربة بشرية.<br><small dir=\"ltr\">Stahl 8e, p. 348</small>",
  "interactions3": "الأفيونات ومثبطات الجهاز العصبي التانية: خطر كبح التنفس يزيد. مضادات الحموضة: ممكن تقلل التوافر الحيوي. Naproxen: ممكن يزود الامتصاص.<br><small dir=\"ltr\">Stahl 8e, p. 347</small>"
 },
 {
  "id": "med-buspirone",
  "generic": "Buspirone",
  "cat": "Aux",
  "catLabel": "Azapirone Anxiolytic",
  "tagClass": "tag-purple",
  "pharmClass": "<span class=\"term-unit\">مضاد قلق من فئة الأزاپيرون <span class=\"en-term\">Azapirone Anxiolytic</span></span>",
  "moa": "ناهض جزئي عند مستقبل السيروتونين 1A.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 125; Stahl Essential 5e, printed p. 333, Buspirone</small><p>تفسير الأثر الإكلينيكي عن طريق نشاط المستقبلات قبل وبعد المشبك فرضية، مش فرق علاجي مؤكد. <span class=\"l02-grade\">فرضية سائدة</span><br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 125; Stahl Essential 5e, printed p. 333</small></p>",
  "indications": "النشرة الأمريكية بتذكر علاج اضطرابات القلق أو أعراض القلق لفترة قصيرة؛ مش معناها إنه علاج سريع لنوبة هلع.<br><small dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3da22999-f5fb-49fd-acde-c3006598e985\">Buspirone US label, Indications and Usage</a></small>",
  "dosage": "النشرة الأمريكية بتبدأ بـ<bdi dir=\"ltr\">7.5 mg</bdi> مرتين يوميًا، وبحد أقصى <bdi dir=\"ltr\">60 mg/day</bdi> بعد المعايرة. المرجع Stahl بيعرض بداية مختلفة؛ الأرقام هنا متاخدة من النشرة المذكورة.<br><small dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3da22999-f5fb-49fd-acde-c3006598e985\">Buspirone US label, Dosage and Administration</a>; Stahl 8e, p. 126</small>",
  "formsStrengths": "المرجع بيذكر أقراص <bdi dir=\"ltr\">5, 10, 15, 30 mg</bdi>؛ دي مش قائمة توافر مصرية.<br><small dir=\"ltr\">Stahl 8e, p. 126</small>",
  "contraindications": "النشرة الأمريكية بتمنع الاستخدام عند الحساسية أو الجمع مع مثبطات MAO المستخدمة للاكتئاب، وبتحدد فاصل تبديل.<br><small dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3da22999-f5fb-49fd-acde-c3006598e985\">Buspirone US label, Contraindications</a></small>",
  "adverseEffects": "دوخة وصداع وغثيان وعصبية ممكن يحصلوا.<br><small dir=\"ltr\">Stahl 8e, p. 125</small>",
  "interactions": "مثبطات CYP3A4 ممكن تزود مستوى الدوا، ومحفزات الإنزيم ممكن تقلله. راجع تحذيرات مثبطات MAO في النشرة.<br><small dir=\"ltr\">Stahl 8e, pp. 126; Buspirone US label, Contraindications</small>",
  "monitoring": "راجع أدوية المصاحبة ووظيفة الكبد والكلى لو في قصور؛ المرجع ما بيوصيش بيه في القصور الشديد.<br><small dir=\"ltr\">Stahl 8e, p. 126</small>",
  "pearls": "لو المريض بياخده مع الأكل أو من غيره، خليه ثابت على نفس الطريقة عشان الامتصاص بيتأثر.<br><small dir=\"ltr\">Stahl 8e, p. 126</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Buspar",
    "strength": "10 mg (20 tab)",
    "maker": "",
    "price": 81,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Exupar",
    "strength": "15 mg (20 tab)",
    "maker": "",
    "price": 47,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Buspalex",
    "strength": "15 mg (24 tab)",
    "maker": "",
    "price": 24,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "Maudsley بيقول إن النصائح متعارضة في تعديل الجرعة؛ النشرة الأمريكية ما بتوصيش باستخدامه في القصور الكلوي الشديد. راجع النشرة الخاصة بالمستحضر بدل تطبيق نسبة ثابتة على الحالة.<br><small class=\"l02-src\" dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3da22999-f5fb-49fd-acde-c3006598e985\">Maudsley 15e, Table 8.11, p. 776; Buspirone US label, Use in Patients with Impaired Hepatic or Renal Function</a></small>",
  "hepatic": "يُستخدم بحذر، ومش موصى بيه في القصور الكبدي الشديد<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 126.</small>",
  "pregnancy": "<b>الحمل:</b> ما فيش دراسات بشرية مضبوطة ودراسات الحيوان ما أظهرتش أضرار؛ مش موصى بيه عمومًا في الحمل<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 127. <b>الرضاعة:</b> القياسات البشرية المحدودة بتشير لمستويات قليلة في اللبن، ومفيش بيانات كفاية عن الاستخدام الطويل. النشرة الأمريكية بتفضّل تجنّبه لو ممكن؛ راجع العلاج مع الطبيب قبل تغيير الدوا أو الرضاعة. <a href=\"https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=3da22999-f5fb-49fd-acde-c3006598e985\">Buspirone US label, Nursing Mothers</a>; <a href=\"https://www.ncbi.nlm.nih.gov/books/NBK501449/\">LactMed: Buspirone, Summary of Use and Effects in Breastfed Infants</a>.</small>",
  "interactions3": "مثبطات ومحفزات CYP3A4 ممكن تغيّر مستوى Buspirone. النشرة الأمريكية بتمنع الجمع مع مثبطات MAO المستخدمة للاكتئاب، وبتفصل قواعد التبديل والتعامل مع Linezolid وIV methylene blue.<br><small dir=\"ltr\"><a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3da22999-f5fb-49fd-acde-c3006598e985\">Buspirone US label, Contraindications; Drug Interactions</a></small>"
 },
 {
  "id": "med-propranolol",
  "generic": "Propranolol",
  "cat": "Aux",
  "catLabel": "Beta Blocker",
  "tagClass": "tag-purple",
  "pharmClass": "<span class=\"term-unit\">حاصر بيتا <span class=\"en-term\">Beta Blocker</span></span>",
  "moa": "حاصر غير انتقائي لمستقبلات بيتا الأدرينالية.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 681; <a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ac196ff5-9215-402b-bc57-69aa87f8bade\">Inderal XL US label §§11, 12.2</a></small>",
  "indications": "المرجع بيذكر استعمالات منها الوقاية من الصداع النصفي والرعاش الأساسي. مراجعة تجارب القلق ما لقتش دليل كفاية للاستخدام الروتيني في اضطرابات القلق.<br><small dir=\"ltr\">Stahl 8e, p. 681; <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC4724794/\">Steenen 2016, Discussion</a></small>",
  "dosage": "مفيش جرعة مثبتة لعلاج اضطراب الهلع من الأدلة اللي اتراجعت؛ جرعات الضغط أو الصداع النصفي مش جرعات هلع.<br><small dir=\"ltr\"><a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC4724794/\">Steenen 2016, Discussion</a></small>",
  "formsStrengths": "المرجع بيذكر أشكال فورية وممتدة ومحلول وحقن؛ مش دليل توافر مصري.<br><small dir=\"ltr\">Stahl 8e, p. 682</small>",
  "contraindications": "بطء القلب، الحصار القلبي فوق الدرجة الأولى، الصدمة القلبية والربو القصبي من الموانع المذكورة.<br><small dir=\"ltr\">Stahl 8e, p. 683</small>",
  "adverseEffects": "بطء قلب، هبوط ضغط وتشنج قصبي ممكن يحصلوا.<br><small dir=\"ltr\">Stahl 8e, p. 682</small>",
  "interactions": "حاصرات قنوات الكالسيوم ممكن تزود الأثر القلبي، وبعض المواد زي Cimetidine ممكن تزود أثر الدوا أو مستواه.<br><small dir=\"ltr\">Stahl 8e, p. 683</small>",
  "monitoring": "راجع النبض والضغط والربو قبل الاختيار؛ دي عوامل ممكن تمنع الاستخدام أو تتطلب احتياط.<br><small dir=\"ltr\">Stahl 8e, pp. 682–683</small>",
  "pearls": "عدم وجود فرق إحصائي واضح في تجارب صغيرة مش دليل إن الدوا مساوي للبنزوديازيبينات في الهلع.<br><small dir=\"ltr\"><a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC4724794/\">Steenen 2016, Discussion</a></small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Inderal",
    "strength": "40 mg (50 tab)",
    "maker": "",
    "price": 100,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Inderal",
    "strength": "10 mg (50 tab)",
    "maker": "",
    "price": 75,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "مفيش تعديل جرعة مطلوب<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 683.</small>",
  "hepatic": "يُستخدم بحذر في القصور الشديد وممكن يحتاج تقليل جرعة<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 683.</small>",
  "pregnancy": "<b>الحمل:</b> ما فيش دراسات مضبوطة على البشر؛ بيتخطى المشيمة وبيُستخدم في حالات محددة بقرار متخصص، ومش موصى بيه كعلاج قلق في الحمل من غير مبرر<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 684. <b>الرضاعة:</b> بيتفرز في اللبن أكتر من كثير من حاصرات بيتا بسبب ذوبانه العالي في الدهون؛ يُوقف الدوا أو الرضاعة إلا لو فايدة الأم مبررة — Stahl 8e, p. 684.</small>",
  "interactions3": "<ol class=\"clean-list\"><li>حاصرات قنوات الكالسيوم — تأثير قلبي إضافي (بطء قلب وتثبيط انقباض)؛ يُستخدم بحذر.</li><li>سيميتيدين، موانع الحمل الفموية، سيبروفلوكساسين — بترفع مستوى البروبرانولول وتأثيره.</li><li>مضادات الالتهاب غير الستيرويدية — بتقلل تأثيره الخافض للضغط؛ والبروبرانولول بيزود الآثار الجانبية للجابابنتين والبنزوديازيبينات</li></ol><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 683.</small>"
 },
 {
  "id": "med-clonidine",
  "generic": "Clonidine",
  "cat": "Aux",
  "catLabel": "Alpha-2 Adrenergic Agonist",
  "tagClass": "tag-purple",
  "pharmClass": "<span class=\"term-unit\">ناهض أدريناليني ألفا-اتنين <span class=\"en-term\">Alpha-2 Adrenergic Agonist</span></span>",
  "moa": "ناهض لمستقبلات ألفا-اتنين الأدرينالية. في علاج الضغط، المدخل بيوصف التنشيط المركزي.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 179; Stahl Essential 5e, printed p. 482, Fig. 11-41</small>",
  "indications": "المرجع بيذكر الضغط، وبعض أشكال الدوا لاضطراب فرط الحركة. جداول الاستخدامات دي ما تثبتش فعالية في الهلع.<br><small dir=\"ltr\">Stahl 8e, pp. 179–180</small>",
  "dosage": "جرعات الضغط واضطراب فرط الحركة مختلفة، وبتتغير كمان مع الشكل الفوري أو الممتد أو اللصقة. مفيش في القسم ده جدول معايرة للهلع.<br><small dir=\"ltr\">Stahl 8e, pp. 180–181</small>",
  "formsStrengths": "المرجع بيفرّق بين الأقراص الفورية والممتدة واللصقات.<br><small dir=\"ltr\">Stahl 8e, p. 180</small>",
  "contraindications": "الحساسية المعروفة مانع في المرجع، والقلب والكلى ليهم احتياطات منفصلة.<br><small dir=\"ltr\">Stahl 8e, p. 182</small>",
  "adverseEffects": "جفاف فم ودوخة وإمساك وتهدئة.<br><small dir=\"ltr\">Stahl 8e, p. 180</small>",
  "interactions": "حاصرات بيتا ممكن تزود شدة رد فعل الإيقاف. مضادات الاكتئاب ثلاثية الحلقات ممكن تقلل الأثر الخافض للضغط.<br><small dir=\"ltr\">Stahl 8e, p. 181</small>",
  "monitoring": "راجع الضغط والنبض مع الأدوية اللي ممكن تبطّأ القلب، وخد بالك من هبوط الضغط والدوخة.<br><small dir=\"ltr\">Stahl 8e, pp. 180–182</small>",
  "pearls": "الوقف المفاجئ ممكن يسبب ارتداد في الضغط؛ راجع السحب التدريجي حسب المستحضر.<br><small dir=\"ltr\">Stahl 8e, p. 181</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [],
  "renal": "يُستخدم بحذر وممكن يحتاج تقليل الجرعة<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 182.</small>",
  "hepatic": "يُستخدم بحذر<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 182.</small>",
  "pregnancy": "<b>الحمل:</b> ما فيش دراسات مضبوطة على البشر ودراسات الحيوان أظهرت تأثيرات ضارة؛ الاستخدام في سن الإنجاب بيتطلب موازنة الفايدة والخطر<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 182. <b>الرضاعة:</b> الدوا بيوصل للبن، واتقاس بمستويات عالية في دم بعض الرضع. ممكن يتفضّل بديل للضغط، خصوصًا مع رضيع حديث الولادة أو خديج. لو ظهرت أعراض عند الرضيع، الطبيب يقيّمها قبل أي قرار بتغيير العلاج أو الرضاعة. <a href=\"https://www.ncbi.nlm.nih.gov/books/NBK501628/\">LactMed: Clonidine, Summary of Use During Lactation</a>; Stahl 8e, p. 182.</small>",
  "interactions3": "<ol class=\"clean-list\"><li>حاصرات بيتا — خطر أعراض انسحاب شديدة (ارتداد ضغط) لما الكلونيدين يتوقف.</li><li>مضادات الاكتئاب ثلاثية الحلقات — بتقلل تأثيره الخافض للضغط.</li><li>الديجيتاليس وحاصرات قنوات الكالسيوم وحاصرات بيتا — خطر بطء قلب أو إحصار أذيني بطيني</li></ol><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 181.</small>"
 },
 {
  "id": "med-guanfacine",
  "generic": "Guanfacine",
  "cat": "Aux",
  "catLabel": "Alpha-2A Adrenergic Agonist",
  "tagClass": "tag-purple",
  "pharmClass": "<span class=\"term-unit\">ناهض أدريناليني ألفا-اتنين-أ <span class=\"en-term\">Alpha-2A Adrenergic Agonist</span></span>",
  "moa": "ناهض انتقائي نسبيًا لمستقبل ألفا-اتنين-أ الأدرينالي.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 357; Stahl Essential 5e, printed p. 482, Fig. 11-40</small><p>تفسير الأثر في اضطراب فرط الحركة بتنشيط مستقبلات الجبهة بعد المشبك فرضية، مش دليل على علاج القلق. <span class=\"l02-grade\">فرضية سائدة</span><br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 357; Stahl Essential 5e, printed pp. 482–483</small></p>",
  "indications": "المرجع بيذكر ارتفاع الضغط واضطراب فرط الحركة لدى الأطفال للشكل الممتد. ده مش دليل لعلاج اضطرابات القلق.<br><small dir=\"ltr\">Stahl 8e, p. 357</small>",
  "dosage": "الشكل الفوري والممتد ليهم جداول مختلفة؛ ما تستخدمش نظام دواء الضغط كنظام جاهز لعلاج القلق.<br><small dir=\"ltr\">Stahl 8e, pp. 358–359</small>",
  "formsStrengths": "المرجع بيذكر أقراص فورية وممتدة بتركيزات مختلفة.<br><small dir=\"ltr\">Stahl 8e, p. 358</small>",
  "contraindications": "الحساسية المعروفة مانع في المرجع، وفيه احتياط مع بطء القلب أو هبوط الضغط أو الإغماء.<br><small dir=\"ltr\">Stahl 8e, p. 359</small>",
  "adverseEffects": "تهدئة ودوخة وجفاف الفم والإمساك وألم البطن.<br><small dir=\"ltr\">Stahl 8e, p. 357</small>",
  "interactions": "في Guanfacine ممتد المفعول، مثبطات CYP3A4 المتوسطة والقوية ممكن تزود التعرض للدوا؛ محفزات الإنزيم ممكن تقلله. راجع قوة التداخل والمستحضر قبل تفسير أي تغير. مع حمض الفالبرويك ممكن يزيد مستواه؛ آلية التداخل مش معروفة. راجع كمان التهدئة أو هبوط الضغط مع الأدوية اللي تعلي نفس الأثر.<br><small dir=\"ltr\" class=\"l02-src\"><a href=\"https://www.ema.europa.eu/en/documents/product-information/intuniv-epar-product-information_en.pdf\">Intuniv EU SmPC §§4.2, 4.5; Guanfacine ER US label §§2.7, 7</a></small>",
  "monitoring": "راجع النبض والضغط لو فيه قابلية لبطء القلب أو هبوط الضغط؛ القصور الكلوي والكبدي ليهم احتياطات منفصلة.<br><small dir=\"ltr\">Stahl 8e, p. 359</small>",
  "pearls": "خد بالك من الارتداد عند الوقف؛ المرجع بينصح بالتدرج.<br><small dir=\"ltr\">Stahl 8e, p. 358</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [],
  "renal": "الجرعات لازم تكون أقل<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 359.</small>",
  "hepatic": "يُستخدم بحذر<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 359.</small>",
  "pregnancy": "<b>الحمل:</b> ما فيش دراسات مضبوطة على البشر<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 359. <b>الرضاعة:</b> مش معروف إذا بيتفرز في اللبن وبيُفترض إنه بيتفرز؛ يُوقف الدوا أو الرضاعة — Stahl 8e, p. 359.</small>",
  "interactions3": "في Guanfacine ممتد المفعول، مثبطات CYP3A4 المتوسطة والقوية ممكن تزود التعرض للدوا؛ محفزات الإنزيم ممكن تقلله. راجع قوة التداخل والمستحضر قبل تفسير أي تغير. مع حمض الفالبرويك ممكن يزيد مستواه؛ آلية التداخل مش معروفة. راجع كمان التهدئة أو هبوط الضغط مع الأدوية اللي تعلي نفس الأثر.<br><small dir=\"ltr\" class=\"l02-src\"><a href=\"https://www.ema.europa.eu/en/documents/product-information/intuniv-epar-product-information_en.pdf\">Intuniv EU SmPC §§4.2, 4.5; Guanfacine ER US label §§2.7, 7</a></small>"
 },
 {
  "id": "med-quetiapine",
  "generic": "Quetiapine",
  "cat": "SGA",
  "catLabel": "Second-Generation Antipsychotic",
  "tagClass": "tag-warn",
  "pharmClass": "<span class=\"term-unit\">مضاد ذهان من الجيل التاني <span class=\"en-term\">Second-Generation Antipsychotic</span></span>",
  "moa": "بيحصر مستقبلات الدوبامين D2 والسيروتونين 2A؛ وصف الارتباط ما يحددش لوحده مكانه في علاج القلق.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 695; Stahl Essential 5e, printed pp. 219, 227, Fig. 5-45</small>",
  "indications": "المرجع بيذكر الفصام واضطراب ثنائي القطب، واستعمالًا مع مضادات الاكتئاب لبعض الحالات. لازم تفصل ده عن سؤال علاج القلق.<br><small dir=\"ltr\">Stahl 8e, pp. 695–696</small>",
  "dosage": "المرجع بيفرّق بين الشكل الفوري والممتد، وبين الجرعة حسب الاستعمال؛ ما تنقلش جرعة الفصام إلى سياق القلق.<br><small dir=\"ltr\">Stahl 8e, pp. 698–699</small>",
  "formsStrengths": "المرجع بيذكر أقراص فورية وممتدة؛ راجع الشكل نفسه بدل الاعتماد على الاسم العام.<br><small dir=\"ltr\">Stahl 8e, p. 698</small>",
  "contraindications": "الحساسية المعروفة للدواء مانع؛ راجع تحذيرات هبوط الضغط وإطالة QTc منفصلة.<br><small dir=\"ltr\">Stahl 8e, pp. 699–700</small>",
  "adverseEffects": "دوخة، تهدئة وزيادة وزن؛ وخطر السكري واضطراب الدهون ممكن يزيد.<br><small dir=\"ltr\">Stahl 8e, p. 697</small>",
  "interactions": "مثبطات CYP3A4 ممكن ترفع تركيزه؛ وتأثير أدوية الضغط ممكن يزيد. المرجع بينصح بتجنب الجمع مع أدوية تطيل QTc.<br><small dir=\"ltr\">Stahl 8e, p. 699</small>",
  "monitoring": "تابع الوزن وعوامل الخطر الأيضية؛ وخد بالك من هبوط الضغط عند اللي عندهم قابلية له.<br><small dir=\"ltr\">Stahl 8e, pp. 697, 699</small>",
  "pearls": "لو المريض نام أحسن، ما تعتبرش النعاس وحده دليل إن الاضطراب اتحسّن؛ التهدئة نفسها أثر جانبي معروف.<br><small dir=\"ltr\">Stahl 8e, p. 697</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Seroquel XR",
    "strength": "XR 400 mg (30 tab)",
    "maker": "AstraZeneca - الأصلي",
    "price": 915,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Seroquel XR",
    "strength": "XR 300 mg (30 tab)",
    "maker": "AstraZeneca - الأصلي",
    "price": 759,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Quitapex XR",
    "strength": "XR 400 mg (30 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 387,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Quitapex XR",
    "strength": "XR 300 mg (30 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 336,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Quitapex XR",
    "strength": "XR 200 mg (30 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 261,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Quitapex",
    "strength": "100 mg (10 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 186,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Seroquel XR",
    "strength": "XR 200 mg (30 tab)",
    "maker": "AstraZeneca - الأصلي",
    "price": 143,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Seroquel IR",
    "strength": "IR 100 mg (10 tab)",
    "maker": "AstraZeneca - الأصلي",
    "price": 116.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Quitapex XR",
    "strength": "XR 50 mg (10 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 111,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Quitapex",
    "strength": "25 mg (30 tab)",
    "maker": "Multi-Apex - محلي",
    "price": 87,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Seroquel IR",
    "strength": "IR 50 mg (10 tab)",
    "maker": "AstraZeneca - الأصلي",
    "price": 66.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Seroquel IR",
    "strength": "IR 25 mg (10 tab)",
    "maker": "AstraZeneca - الأصلي",
    "price": 44.5,
    "originator": false,
    "lowest": false
   }
  ],
  "hepatic": "التصفية بتقل في القصور الكبدي. جدول المرجع بيفرّق بين الجرعة المبدئية للمستحضر الفوري والممتد في القصور الكبدي.<br><small dir=\"ltr\">Maudsley 15e, Table 8.1, p. 756</small>",
  "renal": "التصفية بتقل في القصور الكلوي الشديد، لكن الشركة المذكورة في المرجع بتقول إن تعديل الجرعة مش لازم.<br><small dir=\"ltr\">Maudsley 15e, Table 8.8, p. 771</small>",
  "pregnancy": "مفيش دراسات مضبوطة في الحوامل في المرجع ده. التعرض لمضادات الذهان في التلت التالت ممكن يصاحبه أعراض انسحاب أو حركات غير طبيعية عند المولود.<br><small dir=\"ltr\">Stahl 8e, pp. 700–701</small>",
  "interactions3": "مثبطات CYP3A4: ممكن ترفع مستوى الدواء. أدوية الضغط: تأثيرها ممكن يزيد. الأدوية اللي بتطوّل QTc: المرجع بينصح بتجنب الجمع.<br><small dir=\"ltr\">Stahl 8e, p. 699</small>"
 },
 {
  "id": "med-aripiprazole",
  "generic": "Aripiprazole",
  "cat": "SGA",
  "catLabel": "Second-Generation Antipsychotic",
  "tagClass": "tag-warn",
  "pharmClass": "<span class=\"term-unit\">مضاد ذهان من الجيل التاني <span class=\"en-term\">Second-Generation Antipsychotic</span></span>",
  "moa": "ناهض جزئي لمستقبل الدوبامين D2.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 55; Stahl Essential 5e, printed p. 229, Fig. 5-56</small><p>تغيّر أثره مع نشاط الدوبامين في الدوائر المختلفة تفسير مقترح، مش قياس مباشر عند المريض. <span class=\"l02-grade\">فرضية سائدة</span><br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 55; Stahl Essential 5e, printed p. 229</small></p>",
  "indications": "المرجع بيفصل بين استعمالات الفصام والهوس، والاستخدام المساعد في الاكتئاب. ده مش تصريح بتدعيم علاج القلق روتينيًا.<br><small dir=\"ltr\">Stahl 8e, pp. 55, 58</small>",
  "dosage": "جرعة التدعيم في الاكتئاب مختلفة عن جرعة الفصام أو الهوس، وعن جرعة الحقن. راجع جدول الاستعمال المقصود.<br><small dir=\"ltr\">Stahl 8e, pp. 58–59</small>",
  "formsStrengths": "المرجع بيذكر أقراص ومحلول وحقن قصيرة وطويلة المفعول، بمستحضرات وإجراءات انتقال مختلفة.<br><small dir=\"ltr\">Stahl 8e, pp. 58–59</small>",
  "contraindications": "الحساسية المعروفة مانع؛ حالة القلب والضغط وتداخلات الدوا ليها تحذيرات منفصلة.<br><small dir=\"ltr\">Stahl 8e, pp. 59–60</small>",
  "adverseEffects": "أكاثيزيا وأرق وتنشيط ودوخة وغثيان ممكن يحصلوا.<br><small dir=\"ltr\">Stahl 8e, p. 57</small>",
  "interactions": "مثبطات CYP3A4 أو CYP2D6 ممكن ترفع مستواه؛ محفزات CYP3A4 ممكن تقلله.<br><small dir=\"ltr\">Stahl 8e, p. 59</small>",
  "monitoring": "اسأل عن التململ الحركي والأرق والتنشيط بدل اعتبارهم تدهور للقلق من غير تقييم.<br><small dir=\"ltr\">Stahl 8e, pp. 57, 59–60</small>",
  "pearls": "لو المريض بيقول مش قادر يقعد، افتكر الأكاثيزيا كأثر دوائي محتمل، خصوصًا بعد بداية العلاج أو التغيير.<br><small dir=\"ltr\">Stahl 8e, pp. 57–58</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Abilify Maintena",
    "strength": "400 mg I.M. Prefilled Syringe",
    "maker": "Otsuka",
    "price": 4062,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Abilify Maintena",
    "strength": "300 mg I.M. Prefilled Syringe",
    "maker": "Otsuka",
    "price": 3090,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Abilify",
    "strength": "15 mg (10 tab)",
    "maker": "Otsuka - الأصلي",
    "price": 330.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Aripiprex",
    "strength": "30 mg (30 tab)",
    "maker": "Sigma - محلي",
    "price": 318,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Abilify",
    "strength": "10 mg (10 tab)",
    "maker": "Otsuka - الأصلي",
    "price": 220.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Aripiprex",
    "strength": "10 mg (30 tab)",
    "maker": "Sigma - محلي",
    "price": 162,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Abilify",
    "strength": "5 mg (10 tab)",
    "maker": "Otsuka - الأصلي",
    "price": 134.5,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Aripiprex",
    "strength": "15 mg (20 tab)",
    "maker": "Sigma - محلي",
    "price": 132,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Aripiprex",
    "strength": "20 mg (20 tab)",
    "maker": "Sigma - محلي",
    "price": 132,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Aripipracare",
    "strength": "10 mg (30 tab)",
    "maker": "MULTICARE - محلي",
    "price": 90,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Aripipracare",
    "strength": "20 mg (20 scored tab)",
    "maker": "MULTICARE - محلي",
    "price": 80,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Aripiprex Oral Sol.",
    "strength": "1 mg/ml Oral Solution (100 ml)",
    "maker": "Sigma",
    "price": 44,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Aripiprex Vial",
    "strength": "9.75 mg/1.3ml (1 Vial I.M.)",
    "maker": "Sigma",
    "price": 21.5,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "مفيش تعديل جرعة مطلوب<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 60.</small>",
  "hepatic": "بيتأيض كبديًا بشكل كبير، والبيانات محدودة إن القصور الكبدي تأثيره بسيط على الحركية؛ الشركة بتقول مفيش تعديل جرعة مطلوب في القصور الخفيف إلى المتوسط، ويلزم حذر في القصور الشديد<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.1, p. 755.</small>",
  "pregnancy": "<b>الحمل:</b> ما فيش دراسات مضبوطة؛ في التلث التالت ممكن يظهر على المولود حركات عضلية غير طبيعية وأعراض انسحاب (تهيّج، تغيّر في قوة العضلات، رعشة، نعاس، صعوبة تنفس أو تغذية)؛ والأريبيبرازول ممكن يكون مفضل في بعض الحالات لعدم ارتباطه بزيادة سكر الحمل<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, p. 717؛ Stahl 8e, p. 60. <b>الرضاعة:</b> بيتفرز في اللبن؛ يُوقف الدوا أو الرضاعة، ولو استمرت الرضاعة يتراقب الطفل — Stahl 8e, p. 61.</small>",
  "interactions3": "مثبطات CYP2D6 القوية زي Fluoxetine وParoxetine، أو مثبطات CYP3A4 القوية زي Ketoconazole، ممكن ترفع مستوى الدوا. Carbamazepine محفّز CYP3A4 ممكن يقلله. راجع النشرة الخاصة بالمستحضر قبل تعديل الجرعة.<br><small dir=\"ltr\">Stahl 8e, p. 59</small>"
 },
 {
  "id": "med-risperidone",
  "generic": "Risperidone",
  "cat": "SGA",
  "catLabel": "Second-Generation Antipsychotic",
  "tagClass": "tag-warn",
  "pharmClass": "<span class=\"term-unit\">مضاد ذهان من الجيل التاني <span class=\"en-term\">Second-Generation Antipsychotic</span></span>",
  "moa": "بيحصر مستقبلات الدوبامين D2 والسيروتونين 2A.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 713; Stahl Essential 5e, printed pp. 222, 235, Fig. 5-49 and receptor comparison with paliperidone</small>",
  "indications": "المرجع بيذكر الفصام واستعمالات أخرى مرتبطة بالتشخيص والمستحضر. ده مش توصية كخط أول لاضطرابات القلق.<br><small dir=\"ltr\">Stahl 8e, pp. 713–714</small>",
  "dosage": "ما تنقلش الجرعة بين الفموي والحقن طويلة المفعول؛ في القصور الكلوي والكبدي راجع جدول منفصل.<br><small dir=\"ltr\">Stahl 8e, pp. 716–718</small>",
  "formsStrengths": "المرجع بيذكر أقراص ومحلول وأشكال حقن طويلة المفعول؛ طرق التحويل بتختلف بينهم.<br><small dir=\"ltr\">Stahl 8e, pp. 716–718</small>",
  "contraindications": "الحساسية لـRisperidone أو Paliperidone مانع في المرجع.<br><small dir=\"ltr\">Stahl 8e, p. 717</small>",
  "adverseEffects": "ممكن يحصل تململ وأعراض حركية، وبعض المخاطر الأيضية ممكن تزيد.<br><small dir=\"ltr\">Stahl 8e, p. 715</small>",
  "interactions": "Fluoxetine وParoxetine ممكن يرفعوا مستوى الدوا، وCarbamazepine ممكن يقلله؛ Risperidone ممكن يعاكس Levodopa.<br><small dir=\"ltr\">Stahl 8e, p. 717</small>",
  "monitoring": "تابع الأعراض الحركية وعوامل الخطر الأيضية، وراجع أدوية الضغط معاه.<br><small dir=\"ltr\">Stahl 8e, pp. 715, 717</small>",
  "pearls": "وجود مستحضر حقن طويل المفعول ما يخليش كل الحقن متبادلة مع الأقراص؛ راجع طريقة البدء لكل منتج.<br><small dir=\"ltr\">Stahl 8e, pp. 716–718</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Risperdal Consta",
    "strength": "37.5 mg Vial",
    "maker": "Janssen",
    "price": 1693,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Risperdal Consta",
    "strength": "25 mg Vial",
    "maker": "Janssen",
    "price": 1151,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Risperdal",
    "strength": "4 mg (20 F.C. tab)",
    "maker": "Janssen - الأصلي",
    "price": 374,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Risperdal",
    "strength": "2 mg (20 F.C. tab)",
    "maker": "Janssen - الأصلي",
    "price": 190,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Risperdal Oral Sol.",
    "strength": "1 mg/ml Oral Solution (30 ml)",
    "maker": "Janssen",
    "price": 137,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Apexidone",
    "strength": "3 mg (30 F.C. tab)",
    "maker": "Multi-Apex - محلي",
    "price": 126,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Apexidone",
    "strength": "4 mg (30 F.C. tab)",
    "maker": "Multi-Apex - محلي",
    "price": 126,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Apexidone",
    "strength": "2 mg (20 F.C. tab)",
    "maker": "Multi-Apex - محلي",
    "price": 75,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Apexidone Syrup",
    "strength": "1 mg/ml Syrup (100 ml)",
    "maker": "Multi-Apex",
    "price": 60,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Apexidone",
    "strength": "1 mg (20 F.C. tab)",
    "maker": "Multi-Apex - محلي",
    "price": 54,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Apexidone",
    "strength": "0.5 mg (30 F.C. tab)",
    "maker": "Multi-Apex - محلي",
    "price": 49.5,
    "originator": false,
    "lowest": false
   }
  ],
  "hepatic": "Maudsley بيفصل الجرعة في القصور الكبدي الشديد حسب المستحضر، وبيفرّق بين بدء الفموي وشروط الانتقال لبعض الحقن. تقرير سمية الكبد مذكور كحالة واحدة، مش قاعدة لكل مريض.<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15e, Table 8.1, p. 756</small>",
  "pregnancy": "زيادة صغيرة في الخطر المطلق للتشوهات في دراسة واحدة، والقراءة الحذرة إنها إشارة أمان محتاجة بحث<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Chapter 7, p. 716</b>.</small>",
  "renal": "تصفية الدواء ومستقلبه النشط بتقل في القصور المتوسط للشديد؛ الجدول بيفصّل البدء بجرعة أقل والتدرج، وبيفرّق بين الفموي والحقن.<br><small dir=\"ltr\">Maudsley 15e, Table 8.8, p. 771</small>",
  "interactions3": "Fluoxetine وParoxetine: ممكن يرفعوا مستوى Risperidone. Carbamazepine: ممكن يقلل مستواه. Levodopa ومحفزات الدوبامين: Risperidone ممكن يعاكس تأثيرهم.<br><small dir=\"ltr\">Stahl 8e, p. 717</small>"
 },
 {
  "id": "med-mirtazapine",
  "generic": "Mirtazapine",
  "cat": "Bonus",
  "catLabel": "NaSSA",
  "tagClass": "tag-success",
  "pharmClass": "<span class=\"term-unit\">مضاد اكتئاب من فئة NaSSA <span class=\"en-term\">NaSSA</span></span>",
  "moa": "بيحصر مستقبلات ألفا-اتنين قبل المشبك وبعض مستقبلات السيروتونين والهيستامين.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 525; Stahl Essential 5e, printed pp. 308–309, Fig. 7-40</small>",
  "indications": "المرجع بيذكر الاكتئاب وعدة استعمالات متداولة في القلق؛ مجرد ذكرها مش بيان ترخيص أو ترتيب علاجي.<br><small dir=\"ltr\">Stahl 8e, p. 525</small>",
  "dosage": "في مدخل الدوا، البداية <bdi dir=\"ltr\">15 mg</bdi> مساءً والحد المعتاد <bdi dir=\"ltr\">45 mg/day</bdi> بعد التدرج؛ ده مش بروتوكول لمنع تنشيط الـSSRI.<br><small dir=\"ltr\">Stahl 8e, p. 527</small>",
  "formsStrengths": "المرجع بيذكر أقراص عادية وأقراص بتذوب في الفم بتركيزات مختلفة.<br><small dir=\"ltr\">Stahl 8e, p. 527</small>",
  "contraindications": "مثبطات MAO والحساسية المعروفة موانع في المرجع.<br><small dir=\"ltr\">Stahl 8e, p. 528</small>",
  "adverseEffects": "التهدئة والدوخة وزيادة الشهية والوزن وجفاف الفم من الآثار المذكورة.<br><small dir=\"ltr\">Stahl 8e, p. 526</small>",
  "interactions": "الترامادول ممكن يزود التشنجات، ومثبطات MAO ممكن تسبب متلازمة السيروتونين، والكحول ممكن يزود التهدئة.<br><small dir=\"ltr\">Stahl 8e, p. 527</small>",
  "monitoring": "تابع التهدئة والشهية والوزن، وراجع القصور الكلوي والكبدي قبل المعايرة.<br><small dir=\"ltr\">Stahl 8e, pp. 526, 528</small>",
  "pearls": "تحسن النوم لوحده مش دليل على إنه منع تنشيط دواء تاني؛ قارِن الأثر اللي المريض محتاجه بالتهدئة وزيادة الوزن.<br><small dir=\"ltr\">Stahl 8e, pp. 526–527</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Mirtimash",
    "strength": "30 mg (30 tab)",
    "maker": "Mash - محلي",
    "price": 177,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Ramizipine",
    "strength": "30 mg (30 tab)",
    "maker": "AUG - محلي",
    "price": 81,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Remeron",
    "strength": "30 mg (10 tab)",
    "maker": "Organon - الأصلي",
    "price": 29.4,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "GFR <bdi dir=\"ltr\">10–40</bdi>: جرعة عادية مع مراقبة الأعراض الجانبية؛ GFR <bdi dir=\"ltr\">&lt;10</bdi>: ابدأ بجرعة منخفضة وراقب عن قرب<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.9, p. 773.</small>",
  "hepatic": "تقليل الجرعة <bdi dir=\"ltr\">50%</bdi> بناءً على بيانات الحركية، والدوا مهدئ<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.2, p. 758.</small>",
  "pregnancy": "<b>الحمل:</b> ما اتسجلش زيادة في التشوهات الكبرى مع ميرتازابين، والبيانات قليلة عمومًا؛ مش موصى بيه عمومًا في الحمل<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, p. 722؛ Stahl 8e, p. 528. <b>الرضاعة:</b> مش معروف إذا بيتفرز في اللبن وبيُفترض إنه بيتفرز؛ مراقبة الطفل ووقف الدوا أو الرضاعة لو ظهر تهيّج أو تهدئة — Stahl 8e, p. 528.</small>",
  "interactions3": "<ol class=\"clean-list\"><li>مثبطات MAO — متلازمة سيروتونين قاتلة.</li><li>ترامادول — خطر تشنجات أعلى مع مضاد اكتئاب.</li><li>الكحول ومثبطات الجهاز العصبي المركزي — تهدئة تراكمية (الدوا مهدئ أصلًا)؛ ومفيش تفاعلات حركية دوائية مهمة</li></ol><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 527.</small>"
 },
 {
  "id": "med-vortioxetine",
  "generic": "Vortioxetine",
  "cat": "Bonus",
  "catLabel": "Serotonergic Antidepressant",
  "tagClass": "tag-success",
  "pharmClass": "<span class=\"term-unit\">مضاد اكتئاب سيروتونيني <span class=\"en-term\">Serotonergic Antidepressant</span></span>",
  "moa": "بيثبط ناقل السيروتونين وله تأثيرات على أكتر من مستقبل سيروتونين.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 891; Stahl Essential 5e, printed p. 317, Fig. 7-49</small>",
  "indications": "المرجع بيذكر الاكتئاب، وبيسرد القلق العام ضمن استعمالات متداولة. القائمة لوحدها مش إثبات كفاية الدليل في القلق.<br><small dir=\"ltr\">Stahl 8e, p. 891</small>",
  "dosage": "المرجع بيذكر بداية <bdi dir=\"ltr\">10 mg</bdi> مرة يوميًا، مع تعديل الجرعة حسب الاستجابة والتحمل. جرعة المدخل مش جرعة مثبتة لعلاج القلق العام.<br><small dir=\"ltr\">Stahl 8e, p. 893</small>",
  "formsStrengths": "أقراص <bdi dir=\"ltr\">5, 10, 20 mg</bdi> حسب المرجع.<br><small dir=\"ltr\">Stahl 8e, p. 893</small>",
  "contraindications": "مثبطات MAO والحساسية المعروفة للدواء موانع مذكورة.<br><small dir=\"ltr\">Stahl 8e, p. 894</small>",
  "adverseEffects": "غثيان وقيء وإمساك، ومشاكل في الوظيفة الجنسية.<br><small dir=\"ltr\">Stahl 8e, p. 892</small>",
  "interactions": "المثبطات القوية لـCYP2D6 ممكن ترفع مستوى الدوا، ومثبطات MAO ترفع خطر متلازمة السيروتونين.<br><small dir=\"ltr\">Stahl 8e, p. 893</small>",
  "monitoring": "تابع التحمل والأعراض الهضمية، وراجع تاريخ التشنجات أو ثنائي القطب قبل المعايرة.<br><small dir=\"ltr\">Stahl 8e, pp. 892–894</small>",
  "pearls": "راجع التداخلات بدل رفع الجرعة تلقائيًا لو فيه مثبط قوي لـCYP2D6.<br><small dir=\"ltr\">Stahl 8e, p. 893</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Brintellix",
    "strength": "20 mg (14 tab)",
    "maker": "Lundbeck - الأصلي",
    "price": 573,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Brintellix",
    "strength": "10 mg (14 tab)",
    "maker": "Lundbeck - الأصلي",
    "price": 364,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Vortaxmode",
    "strength": "20 mg (20 tab)",
    "maker": "Zata - محلي",
    "price": 334,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Vortaxmode",
    "strength": "15 mg (20 tab)",
    "maker": "Zata - محلي",
    "price": 224,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Vortaxmode",
    "strength": "10 mg (20 tab)",
    "maker": "Zata - محلي",
    "price": 184,
    "originator": false,
    "lowest": false
   }
  ],
  "hepatic": "استقلاب كبدي واسع؛ الخبرة في القصور الكبدي قليلة، لكن دراسات الحرائك بتقول مفيش حاجة لخفض الجرعة<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Table 8.2, p. 758</b>.</small>",
  "renal": "كميات مهملة بتتخرج زي ما هي في البول؛ الشركة بتقول مفيش تعديل في القصور الكلوي والمرحلة النهائية، مع الحذر لنقص البيانات<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Table 8.9, p. 775</b>.</small>",
  "pregnancy": "مفيش دراسات مضبوطة في الحوامل في المرجع ده؛ قرار العلاج بيوازن المخاطر مع خطر عدم العلاج. اتسجلت مضاعفات عند مواليد بعد التعرض لمثبطات إعادة قبط السيروتونين قرب الولادة.<br><small dir=\"ltr\">Stahl 8e, pp. 894–895</small>",
  "interactions3": "مثبطات MAO: خطر متلازمة السيروتونين. مثبطات CYP2D6 القوية: ممكن ترفع مستوى الدواء. مضادات التخثر أو NSAIDs: خطر النزيف ممكن يزيد.<br><small dir=\"ltr\">Stahl 8e, p. 893</small>"
 },
 {
  "id": "med-clomipramine",
  "generic": "Clomipramine",
  "cat": "Bonus",
  "catLabel": "Tricyclic Antidepressant",
  "tagClass": "tag-success",
  "pharmClass": "<span class=\"term-unit\">مضاد اكتئاب ثلاثي الحلقات <span class=\"en-term\">Tricyclic Antidepressant</span></span>",
  "moa": "مضاد اكتئاب ثلاثي الحلقات بيثبط إعادة قبط السيروتونين.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 165; <a href=\"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4074b555-7635-41a9-809d-fae3b3610059\">Anafranil US label, Clinical Pharmacology, Pharmacodynamics</a></small>",
  "indications": "المرجع بيذكر الوسواس القهري. في الهلع، NICE بتذكره كاختيار بعد عدم ملاءمة SSRI أو عدم الاستجابة بعد تجربة مناسبة، وتنبّه إنه خارج الترخيص في التوصية.<br><small dir=\"ltr\">Stahl 8e, p. 165; <a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §1.3.26</a></small>",
  "dosage": "المرجع فيه تدرج للجرعة الفموية. ما تنقلش الجدول للهلع كأنه جرعة خط أول أو للقصور الكبدي أو الكلوي من غير مراجعة.<br><small dir=\"ltr\">Stahl 8e, pp. 167–168</small>",
  "formsStrengths": "المرجع بيذكر كبسولات <bdi dir=\"ltr\">25, 50, 75 mg</bdi>؛ دي مش قائمة توافر محلي.<br><small dir=\"ltr\">Stahl 8e, p. 167</small>",
  "contraindications": "المرجع بيذكر مثبطات MAO وفترة التعافي من احتشاء عضلة القلب وبعض الأدوية اللي ممكن تطول QT بصورة ملحوظة.<br><small dir=\"ltr\">Stahl 8e, p. 168</small>",
  "adverseEffects": "جفاف الفم وإمساك واحتباس بول وتشوش الرؤية ممكن يحصلوا.<br><small dir=\"ltr\">Stahl 8e, p. 166</small>",
  "interactions": "الترامادول ممكن يزود خطر التشنجات؛ مثبطات MAO ترفع خطر متلازمة السيروتونين؛ مثبطات CYP2D6 ممكن ترفع مستوى الدوا.<br><small dir=\"ltr\">Stahl 8e, pp. 167–168</small>",
  "monitoring": "خد بالك من الاحتباس البولي والتهدئة وهبوط الضغط؛ في القصور الكلوي الشديد المرجع بينصح بالمتابعة لاحتمال التراكم.<br><small dir=\"ltr\">Stahl 8e, p. 166; Maudsley 15e, Table 8.9, p. 772</small>",
  "pearls": "اختياره بعد عدم نجاح SSRI للهلع مش نفس ترتيب استعماله في الوسواس.<br><small dir=\"ltr\">Stahl 8e, p. 165; <a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §1.3.26</a></small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Anafronil SR",
    "strength": "SR 75 mg (20 F.C. tab)",
    "maker": "",
    "price": 106,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Anapramine S.R.",
    "strength": "SR 75 mg (20 F.C. tab)",
    "maker": "",
    "price": 72,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Anafronil",
    "strength": "25 mg (30 tab)",
    "maker": "",
    "price": 66,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Anapramine",
    "strength": "50 mg (30 F.C. tab)",
    "maker": "",
    "price": 36,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Anapramine",
    "strength": "25 mg (30 F.C. tab)",
    "maker": "",
    "price": 31.5,
    "originator": false,
    "lowest": false
   }
  ],
  "pregnancy": "ارتباط ضعيف بعيوب القلب مش ممكن استبعاده، ونشرة المنتج الأوروبية بتحذر من أعراض انسحاب في المولود<br><small class=\"l02-src\" dir=\"ltr\"><b>Maudsley 15, Chapter 7, p. 719</b>.</small>",
  "renal": "المرجع بيقول إن تأثير القصور الشديد مش معروف؛ بيقترح جرعة مبدئية منخفضة ومتابعة الاحتباس البولي، الارتباك، التهدئة وهبوط الضغط الوضعي بسبب احتمال التراكم.<br><small dir=\"ltr\">Maudsley 15e, Table 8.9, p. 772</small>",
  "hepatic": "المرجع بينصح بالحذر في القصور الكبدي من غير ما يحدد جرعة في القسم ده.<br><small dir=\"ltr\">Stahl 8e, p. 168</small>",
  "interactions3": "مثبطات MAO: خطر متلازمة السيروتونين. Tramadol: خطر التشنجات يزيد. مثبطات CYP2D6 زي Fluoxetine: ممكن تزود مستوى مضادات الاكتئاب ثلاثية الحلقات.<br><small dir=\"ltr\">Stahl 8e, pp. 167–168</small>"
 },
 {
  "id": "med-agomelatine",
  "generic": "Agomelatine",
  "cat": "Bonus",
  "catLabel": "Melatonergic Antidepressant",
  "tagClass": "tag-success",
  "pharmClass": "<span class=\"term-unit\">مضاد اكتئاب بيأثر على مستقبلات الميلاتونين <span class=\"en-term\">Melatonergic Antidepressant</span></span>",
  "moa": "ناهض عند مستقبلَي الميلاتونين، ومضاد عند مستقبل السيروتونين 2C.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 5; Stahl Essential 5e, printed pp. 306–308, Figs. 7-37 and 7-39</small><p>إعادة ضبط الإيقاع اليومي تفسير مقترح، مش آلية متحققة بتحسم الاستجابة عند مريض بعينه. <span class=\"l02-grade\">فرضية سائدة</span><br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 5; Stahl Essential 5e, printed p. 308, Fig. 7-39</small></p>",
  "indications": "المرجع بيذكر الاكتئاب والقلق العام ضمن الاستعمالات المتداولة؛ ده مش بيان ترخيص مصري.<br><small dir=\"ltr\">Stahl 8e, p. 5</small>",
  "dosage": "مدخل الدوا بيذكر <bdi dir=\"ltr\">25 mg</bdi> وقت النوم، مع إمكانية الزيادة إلى <bdi dir=\"ltr\">50 mg</bdi> بعد أسبوعين حسب الحالة. راجع متابعة الكبد قبل الرفع.<br><small dir=\"ltr\">Stahl 8e, pp. 6–7</small>",
  "formsStrengths": "أقراص <bdi dir=\"ltr\">25 mg</bdi> حسب المرجع.<br><small dir=\"ltr\">Stahl 8e, p. 6</small>",
  "contraindications": "القصور الكبدي أو ارتفاع الترانسامينازات فوق العتبة المذكورة أو مثبط قوي لـCYP1A2 من الموانع في المرجع.<br><small dir=\"ltr\">Stahl 8e, p. 7</small>",
  "adverseEffects": "غثيان ودوخة، وممكن صداع أو أرق أو نعاس.<br><small dir=\"ltr\">Stahl 8e, p. 6</small>",
  "interactions": "الجمع مع مثبطات CYP1A2 القوية زي Fluvoxamine ممنوع في المرجع.<br><small dir=\"ltr\">Stahl 8e, p. 7</small>",
  "monitoring": "تابع وظائف الكبد قبل البدء وأثناء العلاج حسب جدول المرجع؛ راجعها كمان عند زيادة الجرعة.<br><small dir=\"ltr\">Stahl 8e, pp. 6–7</small>",
  "pearls": "راجع موانع الكبد والتداخلات قبل التفكير في زيادة الجرعة، حتى لو التحمل الظاهر كويس.<br><small dir=\"ltr\">Stahl 8e, pp. 6–7</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Agovald",
    "strength": "25 mg (21 F.C. tab)",
    "maker": "",
    "price": 111,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Exomelatine",
    "strength": "25 mg (10 F.C. tab)",
    "maker": "",
    "price": 47.5,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "مفيش بيانات كافية؛ الشركة بتحذر الاستخدام في القصور الكلوي المتوسط أو الشديد رغم إن الحركية ما اتغيرتش في دراسة صغيرة<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.9, p. 772.</small>",
  "hepatic": "ممنوع في القصور الكبدي بما فيه التليف والمرض الكبدي النشط؛ متابعة LFTs عند البداية و<bdi dir=\"ltr\">3</bdi> و<bdi dir=\"ltr\">6</bdi> و<bdi dir=\"ltr\">12</bdi> و<bdi dir=\"ltr\">24</bdi> أسبوع وبعد كل زيادة، والوقف لو الترانساميناز أكثر من <bdi dir=\"ltr\">3</bdi> أضعاف الحد الأعلى<br><small class=\"l02-src\" dir=\"ltr\">Maudsley 15, Table 8.2, p. 757.</small>",
  "pregnancy": "<b>الحمل:</b> ما فيش دراسات مضبوطة، ومش موصى بيه عمومًا في الحمل وخصوصًا التلث الأول<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 7. <b>الرضاعة:</b> النشرة البريطانية بتقول إن بيانات انتقاله في لبن البشر مش كفاية، والخطر على الرضيع ما يتستبعدش. قرار استمرار الرضاعة أو العلاج بيوازن فايدة كل واحد في الحالة، ومش وقف تلقائي. <a href=\"https://www.medicines.org.uk/emc/product/6564/smpc\">Valdoxan UK SmPC, §4.6</a>; Stahl 8e, p. 8.</small>",
  "interactions3": "الجمع مع مثبطات CYP1A2 القوية زي Fluvoxamine مانع في المرجع. عوامل خطر مرض الكبد بتغيّر التقييم، لكن ما يتقالش إن استقلاب الدوا كله بمسار واحد.<br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 7; Maudsley 15e, Table 8.2, p. 757</small>"
 },
 {
  "id": "med-hydroxyzine",
  "generic": "Hydroxyzine",
  "cat": "Bonus",
  "catLabel": "Antihistamine",
  "tagClass": "tag-success",
  "pharmClass": "<span class=\"term-unit\">مضاد للهيستامين <span class=\"en-term\">Antihistamine</span></span>",
  "moa": "مضاد هيستامين من الجيل الأول بيحصر مستقبل الهيستامين H1.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 369; <a href=\"https://www.medicines.org.uk/emc/product/100997/smpc\">Hydroxyzine UK SmPC §5.1</a></small>",
  "indications": "المرجع بيذكر تخفيف أعراض القلق؛ ما تعتبرش ده دليل إنه بديل للعلاج الطويل للهلع. NICE ما بتنصحش بمضادات الهيستامين المهدئة لعلاج الهلع.<br><small dir=\"ltr\">Stahl 8e, p. 369; <a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §1.3.21</a></small>",
  "dosage": "الجرعة تتراجع في نشرة المستحضر؛ النشرة البريطانية بتفصل تعديلات الكلى والكبد وبتوصي بأقل جرعة فعالة لأقصر مدة ممكنة.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/101785/smpc\">Hydroxyzine SmPC, §4.2</a></small>",
  "formsStrengths": "المرجع فيه أقراص وكبسولات وسائل وحقن، حسب السوق والمستحضر.<br><small dir=\"ltr\">Stahl 8e, p. 370</small>",
  "contraindications": "النشرة البريطانية بتذكر إطالة QT المعروفة أو بعض عوامل خطرها، والحمل والرضاعة ضمن الموانع.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/101785/smpc\">Hydroxyzine SmPC, §4.3</a></small>",
  "adverseEffects": "التهدئة وجفاف الفم ورعشة ممكن يحصلوا.<br><small dir=\"ltr\">Stahl 8e, p. 369</small>",
  "interactions": "مثبطات الجهاز العصبي تزود الأثر المهدئ، والأدوية المطيلة لـQTc ممكن تزود الإطالة، ومضادات الكولين ممكن تزود الأعراض المضادة للكولين.<br><small dir=\"ltr\">Stahl 8e, p. 370</small>",
  "monitoring": "راجع تاريخ القلب وأدوية إطالة QT قبل الاختيار، وناقش النعاس والقيادة مع المريض.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/101785/smpc\">Hydroxyzine SmPC, §§4.3–4.4, 4.7</a></small>",
  "pearls": "التهدئة السريعة مش سبب لاستخدامه في الهلع؛ التوصية بتفرق بين تهدئة عرض وعلاج الاضطراب.<br><small dir=\"ltr\"><a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §1.3.21</a></small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Atarax",
    "strength": "10 mg (20 tab)",
    "maker": "",
    "price": 22,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "النشرة البريطانية بتوصي بخفض إجمالي الجرعة اليومية للنصف في القصور الكلوي المتوسط أو الشديد.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/101785/smpc\">Hydroxyzine SmPC, §4.2</a></small>",
  "hepatic": "النشرة البريطانية بتوصي بخفض إجمالي الجرعة اليومية بمقدار التلت تقريبًا، وبتنصح بتجنب الدواء في مرض الكبد الشديد.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/101785/smpc\">Hydroxyzine SmPC, §4.2</a></small>",
  "pregnancy": "النشرة البريطانية بتقول ما يتستخدمش في الحمل أو أثناء الرضاعة.<br><small dir=\"ltr\"><a href=\"https://www.medicines.org.uk/emc/product/101785/smpc\">Hydroxyzine SmPC, §§4.3, 4.6</a></small>",
  "interactions3": "مثبطات الجهاز العصبي: تأثيرها المهدئ ممكن يزيد. الأدوية اللي بتطوّل QTc: ممكن تزيد الإطالة. مضادات الكولين: الآثار المضادة للكولين ممكن تزيد.<br><small dir=\"ltr\">Stahl 8e, p. 370</small>"
 },
 {
  "id": "med-prazosin",
  "generic": "Prazosin",
  "cat": "Bonus",
  "catLabel": "Alpha-1 Blocker",
  "tagClass": "tag-success",
  "pharmClass": "<span class=\"term-unit\">حاصر ألفا-واحد <span class=\"en-term\">Alpha-1 Blocker</span></span>",
  "moa": "حاصر لمستقبلات ألفا-واحد الأدرينالية.<br><small class=\"l02-src\" dir=\"ltr\">Stahl Prescriber 8e, printed p. 671; <a href=\"https://pdf.hres.ca/dpd_pm/00074960.PDF\">Minipress Canadian product monograph §§10.1–10.2 (animal binding and human phenylephrine antagonism)</a></small><p>تفسير تغيّر كوابيس الصدمة بالحصر الأدرينالي فرضية؛ دليل تأثيره على الضغط مش اختبار للفرضية دي. <span class=\"l02-grade\">فرضية سائدة</span><br><small class=\"l02-src\" dir=\"ltr\">Stahl 8e, p. 671</small></p>",
  "indications": "المرجع بيذكر ارتفاع الضغط والكوابيس المصاحبة لاضطراب ما بعد الصدمة. دراسة الكوابيس مش دليل على علاج كل أعراض الاضطراب.<br><small dir=\"ltr\">Stahl 8e, p. 671</small>",
  "dosage": "المرجع بيقول مفيش توصية جرعات رسمية للكوابيس، وبيذكر إن المعايرة فردية حسب التحمل.<br><small dir=\"ltr\">Stahl 8e, pp. 671–672</small>",
  "formsStrengths": "المرجع بيذكر كبسولات <bdi dir=\"ltr\">1, 2, 5 mg</bdi>.<br><small dir=\"ltr\">Stahl 8e, p. 671</small>",
  "contraindications": "الحساسية المعروفة لـPrazosin أو Quinazolines مانع في المرجع.<br><small dir=\"ltr\">Stahl 8e, p. 672</small>",
  "adverseEffects": "دوخة وصداع وإجهاد وتشوش رؤية ممكن يحصلوا؛ الإغماء خطر مهم مع هبوط الضغط.<br><small dir=\"ltr\">Stahl 8e, pp. 671–672</small>",
  "interactions": "مثبطات PDE-5 أو حاصرات بيتا أو حاصرات alpha-1 التانية ممكن تزود هبوط الضغط.<br><small dir=\"ltr\">Stahl 8e, p. 672</small>",
  "monitoring": "تابع الدوخة وهبوط الضغط والإغماء، خصوصًا مع رفع الجرعة أو إضافة دواء خافض للضغط.<br><small dir=\"ltr\">Stahl 8e, p. 672</small>",
  "pearls": "اسأل عن الإغماء وأدوية الضغط قبل المعايرة؛ المرجع بينبه إن زيادات الجرعة السريعة ممكن تزود الخطر.<br><small dir=\"ltr\">Stahl 8e, p. 672</small>",
  "egyptStatus": "reference-only",
  "egyptNote": "اللي ظاهر من ملف الأسماء والأسعار المرفق، مش سعر النهارده أو إثبات توافر أو تسجيل. لو صف مش ظاهر، ده مش معناه إن الدوا مش موجود.",
  "brands": [
   {
    "trade": "Minipress",
    "strength": "2 mg (30 tab)",
    "maker": "",
    "price": 6.75,
    "originator": false,
    "lowest": false
   },
   {
    "trade": "Minipress",
    "strength": "1 mg (30 tab)",
    "maker": "",
    "price": 4.55,
    "originator": false,
    "lowest": false
   }
  ],
  "renal": "يُستخدم بحذر في القصور الشديد؛ ممكن يحتاج جرعة أقل.<br><small dir=\"ltr\">Stahl 8e, p. 672</small>",
  "hepatic": "المرجع بينصح بالحذر في القصور الكبدي من غير ما يحدد جرعة في القسم ده.<br><small dir=\"ltr\">Stahl 8e, p. 672</small>",
  "pregnancy": "مفيش دراسات مضبوطة في الحوامل في المرجع ده؛ استخدامه في الحمل مشروط إن الفايدة المتوقعة تبرر المخاطر المحتملة.<br><small dir=\"ltr\">Stahl 8e, p. 673</small>",
  "interactions3": "مثبطات PDE-5، حاصرات بيتا، وحاصرات alpha-1 التانية: مع كل مجموعة ممكن يزيد هبوط الضغط نتيجة جمع التأثيرات.<br><small dir=\"ltr\">Stahl 8e, p. 672</small>"
 }
];
