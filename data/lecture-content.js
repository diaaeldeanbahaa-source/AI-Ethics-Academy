window.AEA_LECTURE_DETAILS = {
  "lecture-01": {
    objectives: [
      {
        en: "Distinguish fairness, transparency, and accountability as related but separate responsibilities.",
        ar: "التمييز بين الإنصاف والشفافية والمساءلة باعتبارها مسؤوليات مترابطة لكنها منفصلة.",
        eg: "تميّز بين الإنصاف والشفافية والمساءلة كمسؤوليات مرتبطة ببعض لكنها مختلفة.",
      },
      {
        en: "Trace how data, model, deployment, and governance choices can affect an AI system's outcomes.",
        ar: "تتبع أثر اختيارات البيانات والنموذج والنشر والحوكمة في نتائج نظام الذكاء الاصطناعي.",
        eg: "تتبع تأثير اختيارات البيانات والنموذج والنشر والحوكمة على نتايج نظام الذكاء الاصطناعي.",
      },
      {
        en: "Identify why accuracy alone cannot establish that an outcome is fair or accountable.",
        ar: "توضيح سبب عدم كفاية الدقة وحدها لإثبات إنصاف النتيجة أو خضوعها للمساءلة.",
        eg: "توضح ليه الدقة لوحدها مش كفاية عشان تثبت إن النتيجة منصفة أو خاضعة للمساءلة.",
      },
    ],
    sections: [
      {
        title: {
          en: "Three responsibilities",
          ar: "ثلاث مسؤوليات",
          eg: "تلات مسؤوليات",
        },
        body: {
          en: "Fairness concerns unjustified discrimination and equitable treatment, judged in context. Transparency means giving people meaningful information about a system's purpose, limits, inputs, outputs, and relevant decision factors. Accountability means people and organizations remain responsible: decisions need traceability, audit, correction, and routes to review or remedy.",
          ar: "يتعلق الإنصاف بتجنب التمييز غير المبرر وتحقيق المعاملة المنصفة وفق السياق. وتعني الشفافية إتاحة معلومات مفيدة عن غرض النظام وحدوده ومدخلاته ومخرجاته والعوامل ذات الصلة بالقرار. وتعني المساءلة بقاء الأشخاص والمؤسسات مسؤولين، مع إمكان تتبع القرارات وتدقيقها وتصحيحها وإتاحة المراجعة أو الإنصاف.",
          eg: "الإنصاف معناه نتجنب التمييز من غير مبرر ونراعي المعاملة المنصفة حسب السياق. والشفافية معناها نوفر معلومات مفيدة عن هدف النظام وحدوده ومدخلاته ونتايجه والعوامل اللي أثرت في القرار. والمساءلة معناها إن الأشخاص والمؤسسات يفضلوا مسؤولين، مع إمكانية تتبع القرارات ومراجعتها وتصحيحها.",
        },
      },
      {
        title: {
          en: "Look across the system lifecycle",
          ar: "النظر إلى دورة حياة النظام كاملة",
          eg: "بص على دورة حياة النظام كلها",
        },
        body: {
          en: "The slides group influences into data, model, deployment, and governance. Data can omit devices or environments, contain mislabeled traffic, or encode past practices. Model objectives, features, thresholds, and calibration shape trade-offs such as missed attacks versus false alarms. Deployment choices—integrations, automatic blocking, escalation, and human intervention—change practical effects. Governance covers documentation, monitoring, audits, incident response, and clear responsibilities.",
          ar: "تقسم الشرائح العوامل المؤثرة إلى البيانات والنموذج والنشر والحوكمة. فقد تغيب أجهزة أو بيئات عن البيانات، أو تُصنف حركة المرور خطأً، أو تعكس ممارسات سابقة. وتشكل أهداف النموذج وسماته وعتباته ومعايرته مفاضلات مثل تفويت الهجمات مقابل الإنذارات الخاطئة. وتغير خيارات النشر، ومنها التكامل والحظر التلقائي والتصعيد والتدخل البشري، الآثار العملية. وتشمل الحوكمة التوثيق والمراقبة والتدقيق والاستجابة للحوادث وتحديد المسؤوليات.",
          eg: "الشرائح بتقسم العوامل لأربع نواحي: البيانات والنموذج والنشر والحوكمة. ممكن البيانات ما تشملش أجهزة أو بيئات معينة، أو حركة المرور تتسجل بعلامات غلط، أو تعكس ممارسات قديمة. أهداف النموذج وخصائصه والعتبة والمعايرة بتحدد المفاضلة بين هجمات تفوت وإنذارات غلط. واختيارات النشر زي الربط والحظر التلقائي والتصعيد والتدخل البشري بتغير التأثير العملي. والحوكمة تشمل التوثيق والمتابعة والمراجعة والاستجابة للحوادث وتحديد المسؤوليات.",
        },
      },
      {
        title: {
          en: "Fairness needs context",
          ar: "الإنصاف يتطلب مراعاة السياق",
          eg: "الإنصاف محتاج مراعاة السياق",
        },
        body: {
          en: "The intrusion-detection example asks whether users, devices, or network groups experience systematically different false-positive rates. Uneven sampling, historical bias, labels, proxy variables, and threshold choices can contribute to differences. Fairness metrics can conflict, and equal treatment does not always produce equal outcomes. Investigate the cause and operational context rather than treating one metric as a complete answer.",
          ar: "يسأل مثال كشف التسلل عما إذا كان المستخدمون أو الأجهزة أو مجموعات الشبكة تتعرض لمعدلات إيجابيات كاذبة مختلفة بصورة منتظمة. وقد يسهم تفاوت العينات والتحيز التاريخي والوسوم والمتغيرات البديلة واختيار العتبة في هذه الفروق. وقد تتعارض مقاييس الإنصاف، كما أن المعاملة المتساوية لا تنتج دائماً نتائج متساوية. لذلك ينبغي فحص السبب والسياق التشغيلي، لا اعتبار مقياس واحد إجابة كاملة.",
          eg: "مثال كشف التسلل بيسأل هل مستخدمين أو أجهزة أو مجموعات شبكة معينة بيجيلها إنذارات غلط أكتر بشكل مستمر. اختلاف العينات والتحيز التاريخي والعلامات والمتغيرات البديلة واختيار العتبة ممكن يساهموا في الفرق. مقاييس الإنصاف ممكن تتعارض، والمعاملة المتساوية مش دايماً بتطلع نتايج متساوية. عشان كده لازم نفحص السبب والسياق بدل ما نعتبر مقياس واحد إجابة كاملة.",
        },
      },
      {
        title: {
          en: "Useful transparency and real accountability",
          ar: "شفافية مفيدة ومساءلة فعلية",
          eg: "شفافية مفيدة ومساءلة حقيقية",
        },
        body: {
          en: "An explanation should help its audience understand relevant evidence, uncertainty, and limits without exposing sensitive information. Analysts and system administrators may need different levels of detail. Logs should trace data, model versions, configuration, and decisions. Human oversight only works when a reviewer has information, time, and authority to intervene; responsibility should be allocated across developers, operators, and administrators.",
          ar: "ينبغي أن يساعد التفسير جمهوره على فهم الأدلة ذات الصلة وعدم اليقين والقيود من دون كشف معلومات حساسة. وقد يحتاج المحللون ومسؤولو النظام إلى مستويات مختلفة من التفاصيل. وينبغي أن تتيح السجلات تتبع البيانات وإصدارات النموذج والإعدادات والقرارات. ولا يكون الإشراف البشري فعالاً إلا إذا امتلك المراجع المعلومات والوقت والصلاحية للتدخل، مع توزيع المسؤوليات على المطورين والمشغلين والمسؤولين.",
          eg: "المفروض التفسير يساعد الشخص اللي بيستخدمه يفهم الأدلة المهمة وعدم اليقين والحدود من غير ما يكشف معلومات حساسة. المحلل ومسؤول النظام ممكن يحتاجوا تفاصيل مختلفة. السجلات لازم تقدر تتبع البيانات وإصدارات النموذج والإعدادات والقرارات. والإشراف البشري مش هينفع لو المراجع معندوش معلومات أو وقت أو صلاحية يتدخل؛ والمسؤولية لازم تتوزع بوضوح بين المطورين والمشغلين والمسؤولين.",
        },
      },
    ],
    example: {
      en: "A highly accurate intrusion detector can still block legitimate devices after false alerts. Without a clear explanation, logs, human review, and a correction path, accuracy by itself does not establish fairness, transparency, or accountability.",
      ar: "قد يحظر نظام دقيق جداً لكشف التسلل أجهزة مشروعة بسبب إنذارات خاطئة. ومن دون تفسير واضح وسجلات ومراجعة بشرية ومسار للتصحيح، لا تثبت الدقة وحدها الإنصاف أو الشفافية أو المساءلة.",
      eg: "حتى نظام كشف التسلل الدقيق جداً ممكن يحظر أجهزة سليمة بسبب إنذارات غلط. من غير تفسير واضح وسجلات ومراجعة بشرية وطريقة للتصحيح، الدقة لوحدها ما تثبتش الإنصاف أو الشفافية أو المساءلة.",
    },
    lab: {
      en: "Use the Bias Simulator to change group representation, then use the Fairness Checker to compare outcome rates. Neither simulation proves a real system is fair; both help frame questions for data review, context, and oversight.",
      ar: "استخدم محاكي التحيز لتغيير تمثيل المجموعات، ثم استخدم مدقق الإنصاف لمقارنة معدلات النتائج. لا تثبت أي من المحاكاتين إنصاف نظام حقيقي؛ إنما تساعدان على صياغة أسئلة لمراجعة البيانات والسياق والإشراف.",
      eg: "غيّر تمثيل المجموعات في محاكي التحيز، وبعدها قارن معدلات النتايج في مدقق الإنصاف. ولا محاكاة فيهم تثبت إن نظام حقيقي منصف؛ هما بيساعدوا نحدد أسئلة لمراجعة البيانات والسياق والإشراف.",
    },
  },
  "lecture-02": {
    objectives: [
      {
        en: "Recognize the distinct AI uses and possible impacts described across the sectors in the slides.",
        ar: "التعرف على استخدامات الذكاء الاصطناعي وآثاره المحتملة المختلفة في القطاعات الواردة في الشرائح.",
        eg: "تتعرف على استخدامات الذكاء الاصطناعي وتأثيراته المحتملة المختلفة في المجالات اللي في الشرائح.",
      },
      {
        en: "Explain how historical data, proxy variables, access, and context can shape unequal outcomes.",
        ar: "شرح كيف تؤثر البيانات التاريخية والمتغيرات البديلة وإمكانية الوصول والسياق في تفاوت النتائج.",
        eg: "تشرح إزاي البيانات التاريخية والعوامل البديلة وإمكانية الوصول والسياق ممكن يسببوا نتايج متفاوتة.",
      },
      {
        en: "Apply the slide checklist for validation, understandable explanations, human oversight, traceability, appeals, and ongoing monitoring.",
        ar: "تطبيق قائمة الشرائح للتحقق والتفسيرات المفهومة والإشراف البشري والتتبع والاعتراضات والمراقبة المستمرة.",
        eg: "تطبق قائمة الشرائح للتحقق والتفسير المفهوم والإشراف البشري والتتبع والاعتراض والمتابعة المستمرة.",
      },
    ],
    sections: [
      {
        title: {
          en: "Different sectors, different stakes",
          ar: "قطاعات مختلفة وآثار مختلفة",
          eg: "مجالات مختلفة وتأثيرات مختلفة",
        },
        body: {
          en: "The slides describe healthcare uses such as clinical risk prediction, diagnosis support, imaging, and resource allocation; employment uses such as CV screening and candidate ranking; and education uses such as admissions, adaptive learning, proctoring, and dropout-risk support. They also cover credit and fraud in finance, risk tools and facial recognition in justice and public safety, social-media ranking and moderation, and generative AI tools.",
          ar: "تعرض الشرائح استخدامات صحية مثل توقع المخاطر السريرية ودعم التشخيص والتصوير وتوزيع الموارد؛ واستخدامات توظيفية مثل فرز السير الذاتية وترتيب المرشحين؛ واستخدامات تعليمية مثل القبول والتعلم التكيفي ومراقبة الاختبارات ودعم الطلاب المعرضين للتسرب. كما تتناول الائتمان وكشف الاحتيال في التمويل، وأدوات المخاطر والتعرف على الوجوه في العدالة والسلامة العامة، وترتيب المحتوى والإشراف عليه في وسائل التواصل، وأدوات الذكاء الاصطناعي التوليدي.",
          eg: "الشرائح بتعرض استخدامات صحية زي توقع المخاطر ومساعدة التشخيص والتصوير وتوزيع الموارد؛ وفي التوظيف زي فرز السيرة الذاتية وترتيب المتقدمين؛ وفي التعليم زي القبول والتعلم التكيفي ومراقبة الامتحانات ودعم الطلاب المعرضين للتسرب. كمان بتتكلم عن الائتمان وكشف الاحتيال، وأدوات المخاطر والتعرف على الوجوه في العدالة والسلامة، وترتيب المحتوى والإشراف عليه في السوشيال ميديا، وأدوات الذكاء الاصطناعي التوليدي.",
        },
      },
      {
        title: {
          en: "Data can reflect access and history",
          ar: "قد تعكس البيانات فرص الوصول والتاريخ",
          eg: "البيانات ممكن تعكس فرص الوصول والتاريخ",
        },
        body: {
          en: "The healthcare slides note that historic healthcare use can reflect unequal access, and cost can act as a proxy for access rather than medical need. In education, language, disability, access to devices or internet, socioeconomic conditions, and historical outcomes can affect performance. In finance and justice, historical decisions and proxy factors may reproduce earlier disparities. These are reasons to inspect data and outcomes in context, not assumptions about any individual.",
          ar: "تشير شرائح الرعاية الصحية إلى أن الاستخدام التاريخي للخدمات قد يعكس تفاوت فرص الوصول، وأن التكلفة قد تكون بديلاً عن الوصول لا عن الحاجة الطبية. وفي التعليم قد تؤثر اللغة والإعاقة وإمكانية الوصول إلى الأجهزة أو الإنترنت والظروف الاجتماعية والنتائج السابقة. وفي التمويل والعدالة قد تعيد القرارات السابقة والعوامل البديلة إنتاج التفاوتات القديمة. وهذا سبب لفحص البيانات والنتائج في سياقها، لا لإطلاق افتراضات عن الأفراد.",
          eg: "شرائح الصحة بتوضح إن استخدام الخدمات في الماضي ممكن يعكس إن الوصول للرعاية مش متساوي، وإن التكلفة ممكن تبقى بديل عن إمكانية الوصول مش عن الاحتياج الطبي. في التعليم اللغة والإعاقة والأجهزة والإنترنت والظروف الاجتماعية والنتايج القديمة ممكن تأثر. وفي التمويل والعدالة القرارات القديمة والعوامل البديلة ممكن تكرر التفاوتات. ده سبب لمراجعة البيانات والنتايج في سياقها، مش للحكم على شخص بعينه.",
        },
      },
      {
        title: {
          en: "Explain, review, and provide a route to challenge",
          ar: "التفسير والمراجعة وإتاحة الاعتراض",
          eg: "التفسير والمراجعة وإمكانية الاعتراض",
        },
        body: {
          en: "People affected by a system need information they can understand, a way to correct inaccurate data, and a route to appeal significant decisions. Clinicians, educators, reviewers, and other qualified staff need clear limits and authority to exercise judgment. Documentation and traceability help teams understand how a result was produced and who is responsible for follow-up.",
          ar: "يحتاج المتأثرون بالنظام إلى معلومات مفهومة وطريقة لتصحيح البيانات غير الدقيقة ومسار للاعتراض على القرارات المهمة. ويحتاج الأطباء والمعلمون والمراجعون وغيرهم من المختصين إلى حدود واضحة وصلاحية لممارسة الحكم المهني. ويساعد التوثيق والتتبع الفرق على فهم كيفية إنتاج النتيجة ومن المسؤول عن المتابعة.",
          eg: "الناس اللي النظام بيأثر عليهم محتاجين معلومات مفهومة وطريقة لتصحيح البيانات الغلط وطريق للاعتراض على القرارات المهمة. الأطباء والمدرسين والمراجعين والمختصين محتاجين يعرفوا حدود النظام ويبقى عندهم صلاحية يستخدموا حكمهم. التوثيق والتتبع بيساعدوا الفريق يفهم النتيجة اتعملت إزاي ومين مسؤول عن المتابعة.",
        },
      },
      {
        title: {
          en: "A practical responsible-use checklist",
          ar: "قائمة عملية للاستخدام المسؤول",
          eg: "قائمة عملية للاستخدام المسؤول",
        },
        body: {
          en: "The closing slides recommend defining the decision, affected people, legitimate purpose, and risks first. Check data provenance, representation, quality, labels, and history; select contextual measures; document purpose, limits, uncertainty, data, versions, and changes; explain relevant results; give trained reviewers authority and time; keep traceable records; provide appeal and redress; monitor drift, disparities, harms, and misuse after deployment; and assign clear responsibility.",
          ar: "توصي الشرائح الختامية بتحديد القرار والأشخاص المتأثرين والغرض المشروع والمخاطر أولاً. ثم فحص مصدر البيانات وتمثيلها وجودتها ووسومها وتاريخها، واختيار مقاييس مناسبة للسياق، وتوثيق الغرض والحدود وعدم اليقين والبيانات والإصدارات والتغييرات، وشرح النتائج ذات الصلة، ومنح المراجعين المدربين الصلاحية والوقت، والاحتفاظ بسجلات قابلة للتتبع، وإتاحة الاعتراض والإنصاف، ومراقبة الانحراف والتفاوت والأضرار وسوء الاستخدام بعد النشر، وتحديد المسؤولية بوضوح.",
          eg: "الشرائح الأخيرة بتنصح نحدد القرار والناس المتأثرين والهدف المشروع والمخاطر الأول. بعد كده نراجع مصدر البيانات وتمثيلها وجودتها والعلامات والتاريخ، ونختار مقاييس مناسبة للسياق، ونوثق الهدف والحدود وعدم اليقين والبيانات والإصدارات والتغييرات، ونشرح النتايج المهمة، وندي المراجعين المدربين وقت وصلاحية، ونحتفظ بسجلات قابلة للتتبع، ونوفر اعتراض وإنصاف، ونتابع الانحراف والتفاوت والأضرار وسوء الاستخدام بعد النشر، ونحدد المسؤولية بوضوح.",
        },
      },
    ],
    example: {
      en: "The mini-case describes a university using a dropout-risk prediction to trigger support. Questions from the slides include whether groups are flagged differently, whether labels reflect past access, whether support helps or stigmatizes, whether students can understand and correct information, and who reviews false positives and monitors harm.",
      ar: "يعرض المثال الختامي جامعة تستخدم توقع خطر التسرب لتفعيل الدعم. وتشمل أسئلة الشرائح ما إذا كانت المجموعات تُصنف بصورة مختلفة، وما إذا كانت الوسوم تعكس فرص الوصول السابقة، وهل يساعد الدعم أم يسبب وصماً، وهل يستطيع الطلاب فهم المعلومات وتصحيحها، ومن يراجع الإيجابيات الكاذبة ويراقب الضرر.",
      eg: "المثال الأخير عن جامعة بتستخدم توقع خطر التسرب عشان تقدم دعم. أسئلة الشرائح تشمل هل المجموعات بتتحدد بشكل مختلف، وهل العلامات بتعكس فرص قديمة، وهل الدعم بيساعد ولا بيوصم الطالب، وهل الطالب يقدر يفهم المعلومات ويصححها، ومين بيراجع الإيجابيات الكاذبة ويتابع الضرر.",
    },
    lab: {
      en: "Use the Ethical Scenarios activity to work through education or healthcare decisions. Use the Fairness Checker to compare clearly defined fictional rates, and treat any result as a prompt for contextual review—not a complete judgment.",
      ar: "استخدم نشاط السيناريوهات الأخلاقية لمناقشة قرارات التعليم أو الرعاية الصحية. واستخدم مدقق الإنصاف لمقارنة معدلات افتراضية محددة بوضوح، مع اعتبار النتيجة نقطة بداية للمراجعة السياقية لا حكماً كاملاً.",
      eg: "استخدم نشاط السيناريوهات الأخلاقية لمناقشة قرارات التعليم أو الصحة. واستخدم مدقق الإنصاف لمقارنة معدلات افتراضية واضحة، واعتبر النتيجة بداية للمراجعة حسب السياق مش حكماً كاملاً.",
    },
  },
};
