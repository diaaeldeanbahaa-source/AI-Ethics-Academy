window.AEA_SCENARIOS = [
  {
    id: "hospital",
    title: "Hospital prioritization",
    summary: {
      en: "A hospital uses an AI-assisted system to help prioritize patients for review. Staff notice that recommendations may differ between groups. The system is advisory and the hospital team remains responsible.",
      ar: "يستخدم مستشفى نظاماً مساعداً بالذكاء الاصطناعي لترتيب أولوية مراجعة المرضى. يلاحظ الموظفون اختلاف التوصيات بين المجموعات. النظام استشاري ويظل فريق المستشفى مسؤولاً.",
      eg: "مستشفى بيستخدم نظام بيساعده بالذكاء الاصطناعي يرتب أولوية مراجعة المرضى. الموظفين لاحظوا إن التوصيات ممكن تختلف بين المجموعات. النظام استشاري وفريق المستشفى لسه مسؤول.",
    },
    options: [
      {
        id: "pause",
        score: 3,
        principle: "accountability",
        label: {
          en: "Pause use, investigate performance and involve affected communities before a carefully monitored return.",
          ar: "إيقاف الاستخدام مؤقتاً، وفحص الأداء، وإشراك المجتمعات المتأثرة قبل العودة مع مراقبة دقيقة.",
          eg: "نوقف الاستخدام مؤقتاً، ونفحص الأداء، ونشرك المجتمعات المتأثرة قبل ما نرجعله مع متابعة دقيقة.",
        },
        feedback: {
          en: "This approach limits immediate risk while creating space to examine data, impacts, privacy, and safeguards. Human review remains responsible for each decision.",
          ar: "يحد هذا النهج من المخاطر الفورية، ويتيح فحص البيانات والآثار والخصوصية والضمانات. وتظل المراجعة البشرية مسؤولة عن كل قرار.",
          eg: "الطريقة دي بتقلل الخطر الحالي وبتدينا فرصة نفحص البيانات وتأثيرها والخصوصية والضمانات. المراجعة البشرية تفضل مسؤولة عن كل قرار.",
        },
      },
      {
        id: "keep",
        score: 0,
        principle: "fairness",
        label: {
          en: "Continue using the ranking as the deciding factor to avoid delays.",
          ar: "مواصلة استخدام الترتيب باعتباره العامل الحاسم لتجنب التأخير.",
          eg: "نكمل باستخدام الترتيب كأنه العامل الحاسم عشان نتجنب التأخير.",
        },
        feedback: {
          en: "This can transfer responsibility to a system that may be wrong or unevenly helpful. Speed does not remove the need to review evidence, harms, and human accountability.",
          ar: "قد ينقل ذلك المسؤولية إلى نظام قد يخطئ أو يقدم فائدة متفاوتة. ولا تلغي السرعة الحاجة إلى مراجعة الأدلة والأضرار والمساءلة البشرية.",
          eg: "ده ممكن ينقل المسؤولية لنظام ممكن يغلط أو يساعد ناس أكتر من ناس. السرعة مش معناها نسيب مراجعة الأدلة والأضرار والمسؤولية البشرية.",
        },
      },
      {
        id: "hide",
        score: 0,
        principle: "transparency",
        label: {
          en: "Keep the system in use but do not explain its role to patients.",
          ar: "الإبقاء على النظام دون توضيح دوره للمرضى.",
          eg: "نكمل استخدام النظام من غير ما نشرح دوره للمرضى.",
        },
        feedback: {
          en: "Lack of transparency can weaken trust and make it harder to question errors. Privacy and transparency should be considered together, with clear information about the system’s role.",
          ar: "قد يضعف غياب الشفافية الثقة ويصعّب الاعتراض على الأخطاء. وينبغي مراعاة الخصوصية والشفافية معاً، مع توضيح دور النظام.",
          eg: "غياب الوضوح ممكن يقلل الثقة ويصعّب الاعتراض على الأخطاء. لازم نفكر في الخصوصية والشفافية مع بعض ونوضح دور النظام.",
        },
      },
    ],
  },
  {
    id: "education",
    title: "University dropout-risk support",
    summary: {
      en: "A university model flags students as being at risk of dropping out so staff can offer support. The slides ask whether groups are flagged differently, whether past access shapes the labels, whether students can understand and correct the information, and who checks for false positives and harm.",
      ar: "يشير نموذج في جامعة إلى الطلاب المعرضين لخطر التسرب كي يقدم الموظفون الدعم. وتسأل الشرائح عما إذا كانت المجموعات تُصنف بصورة مختلفة، وما إذا كان الوصول السابق يؤثر في الوسوم، وهل يستطيع الطلاب فهم المعلومات وتصحيحها، ومن يراجع الإيجابيات الكاذبة والأضرار.",
      eg: "نموذج في جامعة بيحدد الطلاب المعرضين لخطر التسرب عشان الموظفين يعرضوا عليهم دعم. الشرائح بتسأل هل المجموعات بتتحدد بشكل مختلف، وهل فرص الوصول القديمة بتأثر على العلامات، وهل الطلاب يقدروا يفهموا المعلومات ويصححوها، ومين يراجع الإيجابيات الكاذبة والأضرار.",
    },
    options: [
      {
        id: "review-support",
        score: 3,
        principle: "accountability",
        label: {
          en: "Use flags only to invite a supportive human conversation; disclose the system's role, allow corrections, and monitor group outcomes.",
          ar: "استخدام الإشارات لدعوة الطالب إلى حوار داعم مع شخص مختص فقط، مع توضيح دور النظام وإتاحة التصحيح ومراقبة النتائج بين المجموعات.",
          eg: "نستخدم الإشارة عشان ندعو الطالب لحوار داعم مع مختص بس، ونوضح دور النظام ونسمح بتصحيح البيانات ونتابع النتايج بين المجموعات.",
        },
        feedback: {
          en: "This choice keeps the output advisory, pairs it with human support, and creates routes to correct information and detect uneven impact. It still requires privacy safeguards and checks that support is helpful rather than stigmatizing.",
          ar: "يبقي هذا الاختيار النتيجة استشارية ويربطها بدعم بشري ويتيح تصحيح المعلومات واكتشاف الأثر غير المتكافئ. وما زالت هناك حاجة إلى حماية الخصوصية والتحقق من أن الدعم مفيد ولا يسبب وصماً.",
          eg: "الاختيار ده بيخلي النتيجة استشارية وبيوصلها بدعم بشري، وبيوفر طريقة لتصحيح البيانات واكتشاف التأثير المختلف. ولسه محتاجين حماية الخصوصية ونتأكد إن الدعم مفيد ومش بيوصم الطالب.",
        },
      },
      {
        id: "auto-label",
        score: 0,
        principle: "fairness",
        label: {
          en: "Automatically label every flagged student as likely to fail and share the label broadly.",
          ar: "تصنيف كل طالب تظهر له إشارة آلياً على أنه معرض للفشل ومشاركة التصنيف على نطاق واسع.",
          eg: "نصنف كل طالب ظهر له تنبيه آلياً إنه معرض للفشل ونشارك التصنيف مع ناس كتير.",
        },
        feedback: {
          en: "An uncertain prediction becomes a stigmatizing conclusion, without checking labels, context, or false positives. Broad sharing also creates avoidable privacy risks and removes a meaningful review route.",
          ar: "يتحول التوقع غير المؤكد إلى حكم قد يسبب الوصم من دون فحص الوسوم أو السياق أو الإيجابيات الكاذبة. كما يخلق النشر الواسع مخاطر خصوصية كان يمكن تجنبها ويغيب مسار المراجعة الفعلية.",
          eg: "التوقع غير المؤكد بيتحول لحكم ممكن يوصم الطالب من غير ما نراجع العلامات والسياق أو الإنذارات الغلط. وكمان نشره على نطاق واسع بيعمل مخاطر خصوصية ومفيش طريقة حقيقية للمراجعة.",
        },
      },
      {
        id: "pause-audit",
        score: 2,
        principle: "transparency",
        label: {
          en: "Pause the tool while checking data, group outcomes, and whether students can correct records; resume only with review and monitoring.",
          ar: "إيقاف الأداة مؤقتاً لفحص البيانات ونتائج المجموعات وإمكانية تصحيح الطلاب للسجلات، ثم استئنافها مع المراجعة والمراقبة فقط.",
          eg: "نوقف الأداة مؤقتاً ونراجع البيانات ونتايج المجموعات وهل الطلاب يقدروا يصححوا سجلاتهم، وما نرجعش نستخدمها غير مع مراجعة ومتابعة.",
        },
        feedback: {
          en: "Pausing limits immediate harm and supports a careful audit. The team should also define a useful support purpose, protect student data, and make sure a human remains responsible after any restart.",
          ar: "يحد الإيقاف المؤقت من الضرر الفوري ويدعم التدقيق الدقيق. وينبغي للفريق أيضاً تحديد غرض داعم مفيد وحماية بيانات الطلاب وضمان بقاء المسؤولية البشرية بعد استئناف الاستخدام.",
          eg: "الإيقاف المؤقت بيقلل الضرر الحالي وبيسمح بمراجعة دقيقة. والفريق لازم كمان يحدد هدف مفيد للدعم ويحمي بيانات الطلاب ويتأكد إن البشر مسؤولين لو الاستخدام رجع.",
        },
      },
    ],
  },
  {
    id: "hiring",
    title: "Automated candidate screening",
    summary: {
      en: "An employer uses automated screening to rank applicants and analyze interviews. The lecture notes that historical hiring patterns may be biased and accents, facial expressions, or communication styles may be misinterpreted. A qualified reviewer needs relevant evidence and authority.",
      ar: "يستخدم صاحب عمل نظاماً آلياً لفرز المرشحين وترتيبهم وتحليل المقابلات. وتشير المحاضرة إلى احتمال تحيز أنماط التوظيف السابقة وإساءة تفسير اللهجات أو تعبيرات الوجه أو أساليب التواصل. ويحتاج المراجع المختص إلى أدلة مرتبطة بالوظيفة وصلاحية فعلية.",
      eg: "شركة بتستخدم نظام آلي لفرز المتقدمين وترتيبهم وتحليل المقابلات. المحاضرة بتوضح إن التوظيف القديم ممكن يكون متحيز، وإن اللهجة أو تعبيرات الوش أو طريقة التواصل ممكن تتفهم غلط. والمراجع المختص محتاج أدلة مرتبطة بالشغل وصلاحية حقيقية.",
    },
    options: [
      {
        id: "validate-review",
        score: 3,
        principle: "fairness",
        label: {
          en: "Validate against job-related criteria, inspect group outcomes, explain the tool's role, and give trained reviewers authority to challenge rankings.",
          ar: "التحقق بمعايير مرتبطة بالوظيفة وفحص نتائج المجموعات وشرح دور الأداة ومنح المراجعين المدربين صلاحية الاعتراض على الترتيب.",
          eg: "نتحقق بمعايير مرتبطة بالشغل ونراجع نتايج المجموعات ونوضح دور الأداة وندي للمراجعين المدربين صلاحية يعترضوا على الترتيب.",
        },
        feedback: {
          en: "This addresses job relevance, possible unequal outcomes, transparency, and meaningful human review. Continue monitoring after deployment and give applicants a route to correct inaccurate information.",
          ar: "يعالج هذا الاختيار صلة المعايير بالوظيفة واحتمال تفاوت النتائج والشفافية والمراجعة البشرية الفعلية. وينبغي مواصلة المراقبة بعد النشر وإتاحة تصحيح المعلومات غير الدقيقة للمتقدمين.",
          eg: "ده بيراعي ارتباط المعايير بالشغل واختلاف النتايج المحتمل والشفافية والمراجعة البشرية الحقيقية. لازم كمان نتابع بعد النشر ونوفر للمتقدم طريقة يصحح بيها المعلومات الغلط.",
        },
      },
      {
        id: "rank-only",
        score: 0,
        principle: "accountability",
        label: {
          en: "Hire only from the ranking because automation is faster than a human review.",
          ar: "الاختيار من الترتيب الآلي وحده لأن الأتمتة أسرع من المراجعة البشرية.",
          eg: "نوظف حسب الترتيب الآلي بس عشان الأتمتة أسرع من مراجعة البشر.",
        },
        feedback: {
          en: "Speed does not show that a ranking is job-related or reliable. This removes the review the slides call for and leaves no clear way to question a mistaken result.",
          ar: "لا تثبت السرعة أن الترتيب مرتبط بالوظيفة أو موثوق. ويلغي هذا الاختيار المراجعة التي تدعو إليها الشرائح ولا يترك طريقة واضحة للاعتراض على نتيجة خاطئة.",
          eg: "السرعة ما تثبتش إن الترتيب مرتبط بالشغل أو موثوق. الاختيار ده بيلغي المراجعة اللي الشرائح بتطلبها ومش بيسيب طريقة واضحة للاعتراض على نتيجة غلط.",
        },
      },
      {
        id: "hide-role",
        score: 1,
        principle: "transparency",
        label: {
          en: "Keep using the tool but do not tell applicants that it affects screening.",
          ar: "مواصلة استخدام الأداة من دون إبلاغ المتقدمين بتأثيرها في الفرز.",
          eg: "نكمل استخدام الأداة من غير ما نقول للمتقدمين إنها بتأثر على الفرز.",
        },
        feedback: {
          en: "Keeping the tool's role hidden weakens transparency and makes errors harder to challenge. Explain how the tool is used while protecting legitimate confidential information.",
          ar: "إخفاء دور الأداة يضعف الشفافية ويصعب الاعتراض على الأخطاء. وينبغي توضيح طريقة استخدامها مع حماية المعلومات السرية الضرورية.",
          eg: "إخفاء دور الأداة بيقلل الشفافية وبيصعّب الاعتراض على الغلط. وضحوا بتستخدم إزاي مع حماية المعلومات السرية اللي محتاجة حماية.",
        },
      },
    ],
  },
];
