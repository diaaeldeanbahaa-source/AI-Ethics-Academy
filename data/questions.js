window.AEA_QUESTIONS = [
  {
    id: "l1-fairness-context",
    lecture: 1,
    topic: "fairness",
    question: {
      en: "In the lecture's intrusion-detection example, which comparison can reveal a fairness concern?",
      ar: "في مثال كشف التسلل بالمحاضرة، أي مقارنة قد تكشف مشكلة متعلقة بالإنصاف؟",
      eg: "في مثال كشف التسلل في المحاضرة، أنهي مقارنة ممكن تكشف مشكلة إنصاف؟"
    },
    options: [
      {
        en: "Whether the system has a high overall accuracy, without checking group results",
        ar: "ما إذا كانت دقة النظام الإجمالية مرتفعة من دون فحص نتائج المجموعات",
        eg: "هل دقة النظام الإجمالية عالية من غير ما نبص على نتايج كل مجموعة"
      },
      {
        en: "Whether the system uses the same screen color for every user",
        ar: "ما إذا كان النظام يستخدم لون الشاشة نفسه لكل مستخدم",
        eg: "هل النظام بيستخدم نفس لون الشاشة لكل الناس"
      },
      {
        en: "Whether relevant user, device, or network groups face systematically different false-positive rates",
        ar: "ما إذا كانت مجموعات المستخدمين أو الأجهزة أو الشبكات تتعرض لمعدلات إيجابيات كاذبة مختلفة بصورة منتظمة",
        eg: "هل مجموعات مستخدمين أو أجهزة أو شبكات معينة بيجيلها إنذارات غلط أكتر بشكل مستمر"
      },
      {
        en: "Whether operators can turn off the display",
        ar: "ما إذا كان بإمكان المشغلين إيقاف الشاشة",
        eg: "هل المشغلين يقدروا يطفوا الشاشة"
      }
    ],
    answer: 2,
    explanation: {
      en: "The lecture asks whether users, devices, or network groups experience different false-positive rates. Overall accuracy alone can hide these differences.",
      ar: "تسأل المحاضرة عما إذا كانت مجموعات المستخدمين أو الأجهزة أو الشبكات تتعرض لمعدلات مختلفة من الإيجابيات الكاذبة. وقد تخفي الدقة الإجمالية وحدها هذه الفروق.",
      eg: "المحاضرة بتسأل هل مجموعات المستخدمين أو الأجهزة أو الشبكات بيجيلها إنذارات غلط بمعدلات مختلفة. الدقة الإجمالية لوحدها ممكن تخبي الفرق ده."
    }
  },
  {
    id: "l1-system-factors",
    lecture: 1,
    topic: "data",
    question: {
      en: "Which four areas do the slides use to organize factors that shape ethical outcomes?",
      ar: "ما المجالات الأربعة التي تستخدمها الشرائح لتنظيم العوامل المؤثرة في النتائج الأخلاقية؟",
      eg: "إيه الأربع نواحي اللي الشرائح بتستخدمها لتنظيم العوامل اللي بتأثر على النتايج الأخلاقية؟"
    },
    options: [
      {
        en: "Branding, pricing, advertising, and sales",
        ar: "العلامة التجارية والتسعير والإعلان والمبيعات",
        eg: "العلامة التجارية والتسعير والإعلان والمبيعات"
      },
      {
        en: "Data, model, deployment, and governance",
        ar: "البيانات والنموذج والنشر والحوكمة",
        eg: "البيانات والنموذج والنشر والحوكمة"
      },
      {
        en: "Screen size, color, font, and animation",
        ar: "حجم الشاشة واللون والخط والحركة",
        eg: "حجم الشاشة واللون والخط والحركة"
      },
      {
        en: "Input, password, account, and profile",
        ar: "الإدخال وكلمة المرور والحساب والملف الشخصي",
        eg: "الإدخال وكلمة المرور والحساب والملف الشخصي"
      }
    ],
    answer: 1,
    explanation: {
      en: "The slides examine data choices, model objectives and thresholds, deployment decisions such as automation or escalation, and governance such as monitoring and responsibility.",
      ar: "تفحص الشرائح اختيارات البيانات وأهداف النموذج وعتباته وقرارات النشر مثل الأتمتة أو التصعيد، والحوكمة مثل المراقبة والمسؤولية.",
      eg: "الشرائح بتراجع اختيارات البيانات وأهداف النموذج والعتبات وقرارات النشر زي الأتمتة أو التصعيد، والحوكمة زي المتابعة والمسؤولية."
    }
  },
  {
    id: "l1-threshold",
    lecture: 1,
    topic: "fairness",
    question: {
      en: "The slides describe a higher detection threshold. What trade-off can it create in intrusion detection?",
      ar: "ماذا قد ينتج عن رفع عتبة الكشف في مثال كشف التسلل وفقاً للشرائح؟",
      eg: "الشرائح بتقول إن رفع عتبة الكشف ممكن يعمل إيه في كشف التسلل؟"
    },
    options: [
      {
        en: "No false alarms and no missed attacks",
        ar: "عدم وجود إنذارات خاطئة أو هجمات فائتة",
        eg: "مفيش إنذارات غلط ولا هجمات بتفوت"
      },
      {
        en: "Automatic proof that the system is fair",
        ar: "إثبات تلقائي لإنصاف النظام",
        eg: "إثبات تلقائي إن النظام منصف"
      },
      {
        en: "A guarantee that historical bias disappears",
        ar: "ضمان اختفاء التحيز التاريخي",
        eg: "ضمان إن التحيز القديم يختفي"
      },
      {
        en: "Fewer false alarms, but more attacks may be missed",
        ar: "إنذارات خاطئة أقل، مع احتمال تفويت مزيد من الهجمات",
        eg: "إنذارات غلط أقل، بس ممكن هجمات أكتر تفوت"
      }
    ],
    answer: 3,
    explanation: {
      en: "The lecture notes that a higher threshold may reduce false alerts while missing more attacks. Threshold selection is a contextual trade-off, not a fairness guarantee.",
      ar: "تذكر المحاضرة أن رفع العتبة قد يقلل الإنذارات الخاطئة لكنه قد يؤدي إلى تفويت هجمات أكثر. واختيار العتبة مفاضلة مرتبطة بالسياق وليس ضماناً للإنصاف.",
      eg: "المحاضرة بتوضح إن العتبة الأعلى ممكن تقلل الإنذارات الغلط لكنها تخلي هجمات أكتر تفوت. اختيار العتبة مفاضلة حسب السياق ومش ضمان للإنصاف."
    }
  },
  {
    id: "l1-accountability",
    lecture: 1,
    topic: "accountability",
    question: {
      en: "Why do the slides call for traceable records and clear responsibilities?",
      ar: "لماذا تدعو الشرائح إلى سجلات قابلة للتتبع ومسؤوليات واضحة؟",
      eg: "ليه الشرائح بتطلب سجلات قابلة للتتبع ومسؤوليات واضحة؟"
    },
    options: [
      {
        en: "So responsibility can be transferred entirely to the software",
        ar: "كي تنتقل المسؤولية بالكامل إلى البرنامج",
        eg: "عشان المسؤولية كلها تنتقل للبرنامج"
      },
      {
        en: "So model limitations do not need to be documented",
        ar: "كي لا تكون هناك حاجة لتوثيق حدود النموذج",
        eg: "عشان ما نحتاجش نوثق حدود النموذج"
      },
      {
        en: "So teams can investigate, audit, correct, and respond to harmful or mistaken decisions",
        ar: "كي تتمكن الفرق من فحص القرارات الضارة أو الخاطئة وتدقيقها وتصحيحها والاستجابة لها",
        eg: "عشان الفرق تقدر تفحص القرارات الضارة أو الغلط وتراجعها وتصححها وتستجيب ليها"
      },
      {
        en: "So human reviewers cannot override an output",
        ar: "كي لا يتمكن المراجعون البشر من تجاوز المخرجات",
        eg: "عشان المراجعين البشر ما يقدروش يرفضوا النتيجة"
      }
    ],
    answer: 2,
    explanation: {
      en: "Accountability includes traceability, audits, correction routes, incident response, and allocating responsibility among the people and organizations involved.",
      ar: "تشمل المساءلة التتبع والتدقيق ومسارات التصحيح والاستجابة للحوادث وتوزيع المسؤولية بين الأشخاص والمؤسسات المعنية.",
      eg: "المساءلة تشمل التتبع والمراجعة وطرق التصحيح والاستجابة للمشكلات وتوزيع المسؤولية بين الأشخاص والمؤسسات المعنية."
    }
  },
  {
    id: "l1-transparency",
    lecture: 1,
    topic: "transparency",
    question: {
      en: "According to the slides, what makes an explanation useful?",
      ar: "وفقاً للشرائح، ما الذي يجعل التفسير مفيداً؟",
      eg: "حسب الشرائح، إيه اللي يخلي التفسير مفيد؟"
    },
    options: [
      {
        en: "It gives its audience meaningful information about relevant evidence, limits, and the system's role",
        ar: "أن يقدم لجمهوره معلومات مفيدة عن الأدلة ذات الصلة والحدود ودور النظام",
        eg: "يدي الشخص معلومات مفيدة عن الأدلة المهمة والحدود ودور النظام"
      },
      {
        en: "It guarantees that every system output is correct",
        ar: "أن يضمن صحة كل مخرجات النظام",
        eg: "يضمن إن كل نتيجة من النظام صح"
      },
      {
        en: "It exposes all sensitive security information to everyone",
        ar: "أن يكشف كل المعلومات الأمنية الحساسة للجميع",
        eg: "يكشف كل المعلومات الأمنية الحساسة لكل الناس"
      },
      {
        en: "It replaces independent review and accountability",
        ar: "أن يحل محل المراجعة المستقلة والمساءلة",
        eg: "يستبدل المراجعة والمساءلة"
      }
    ],
    answer: 0,
    explanation: {
      en: "Transparency should be meaningful for its audience and balance useful detail with privacy and confidentiality. An explanation does not itself prove correctness or fairness.",
      ar: "ينبغي أن تكون الشفافية مفيدة لجمهورها وأن توازن بين التفاصيل اللازمة والخصوصية والسرية. ولا يثبت التفسير وحده صحة النظام أو إنصافه.",
      eg: "الشفافية لازم تكون مفيدة للشخص اللي بيستخدمها، وتوازن بين التفاصيل المهمة والخصوصية والسرية. التفسير لوحده ما يثبتش إن النظام صح أو منصف."
    }
  },
  {
    id: "l2-healthcare",
    lecture: 2,
    topic: "context",
    question: {
      en: "Why do the healthcare slides caution that historical healthcare costs can be a problematic target or proxy?",
      ar: "لماذا تحذر شرائح الرعاية الصحية من استخدام التكلفة التاريخية للرعاية هدفاً أو متغيراً بديلاً؟",
      eg: "ليه شرائح الصحة بتحذر من استخدام تكلفة الرعاية القديمة كهدف أو عامل بديل؟"
    },
    options: [
      {
        en: "Costs always measure medical need perfectly",
        ar: "التكاليف تقيس الحاجة الطبية بدقة دائماً",
        eg: "التكلفة دايماً بتقيس الاحتياج الطبي بدقة"
      },
      {
        en: "A proxy removes the need for validation",
        ar: "يلغي المتغير البديل الحاجة إلى التحقق",
        eg: "العامل البديل بيغني عن التحقق"
      },
      {
        en: "Healthcare data cannot contain historical patterns",
        ar: "لا يمكن أن تتضمن بيانات الرعاية الصحية أنماطاً تاريخية",
        eg: "بيانات الصحة ما ينفعش يكون فيها أنماط قديمة"
      },
      {
        en: "Past costs can reflect unequal access to care rather than a person's level of medical need",
        ar: "قد تعكس التكاليف السابقة تفاوت الوصول إلى الرعاية لا مستوى الحاجة الطبية للشخص",
        eg: "التكلفة القديمة ممكن تعكس تفاوت الوصول للرعاية مش احتياج الشخص الطبي"
      }
    ],
    answer: 3,
    explanation: {
      en: "The slides note that historical healthcare utilization can reflect unequal access, and cost can stand in for access rather than severity. Contextual validation is important.",
      ar: "تذكر الشرائح أن استخدام الرعاية تاريخياً قد يعكس تفاوت الوصول إليها، وأن التكلفة قد تمثل الوصول لا شدة الحالة. لذلك يلزم التحقق وفق السياق.",
      eg: "الشرائح بتوضح إن استخدام الرعاية زمان ممكن يعكس إن الوصول مش متساوي، وإن التكلفة ممكن تعبر عن الوصول مش شدة الحالة. عشان كده لازم تحقق حسب السياق."
    }
  },
  {
    id: "l2-employment",
    lecture: 2,
    topic: "context",
    question: {
      en: "Which concern do the employment slides raise about automated interview analysis?",
      ar: "ما مصدر القلق الذي تطرحه شرائح التوظيف بشأن تحليل المقابلات آلياً؟",
      eg: "إيه مصدر القلق اللي شرائح التوظيف بتطرحه عن تحليل المقابلات آلياً؟"
    },
    options: [
      {
        en: "Interview analysis automatically removes historical hiring bias",
        ar: "يزيل تحليل المقابلات تحيز التوظيف التاريخي تلقائياً",
        eg: "تحليل المقابلات بيشيل تحيز التوظيف القديم تلقائياً"
      },
      {
        en: "Accents, facial expressions, or communication styles may be misinterpreted",
        ar: "قد يُساء تفسير اللهجات أو تعبيرات الوجه أو أساليب التواصل",
        eg: "ممكن يتفهموا اللهجات أو تعبيرات الوش أو أساليب التواصل غلط"
      },
      {
        en: "Candidates never need a meaningful review",
        ar: "لا يحتاج المرشحون إلى مراجعة مفيدة",
        eg: "المتقدمين عمرهم ما يحتاجوا مراجعة"
      },
      {
        en: "Job-related criteria are unnecessary",
        ar: "لا حاجة إلى معايير مرتبطة بالوظيفة",
        eg: "مش محتاجين معايير مرتبطة بالوظيفة"
      }
    ],
    answer: 1,
    explanation: {
      en: "The slides warn that automated interview analysis may misinterpret accents, facial expressions, or styles. They also call for validation against job-related criteria and meaningful human review.",
      ar: "تحذر الشرائح من احتمال إساءة تفسير اللهجات أو تعبيرات الوجه أو أساليب التواصل في تحليل المقابلات آلياً، وتدعو إلى التحقق بمعايير مرتبطة بالوظيفة ومراجعة بشرية فعلية.",
      eg: "الشرائح بتحذر إن تحليل المقابلات ممكن يفهم اللهجات أو تعبيرات الوش أو أساليب التواصل غلط. وبتطلب تحقق بمعايير مرتبطة بالشغل ومراجعة بشرية حقيقية."
    }
  },
  {
    id: "l2-education",
    lecture: 2,
    topic: "context",
    question: {
      en: "In the university dropout-risk mini-case, which safeguard is consistent with the slides?",
      ar: "في مثال الجامعة عن خطر التسرب، أي إجراء يتفق مع الشرائح؟",
      eg: "في مثال الجامعة عن خطر التسرب، أنهي إجراء مناسب حسب الشرائح؟"
    },
    options: [
      {
        en: "Explain the system's role, review false positives, let students correct information, and assign monitoring responsibility",
        ar: "توضيح دور النظام ومراجعة الإيجابيات الكاذبة وإتاحة تصحيح المعلومات وتحديد مسؤولية المراقبة",
        eg: "نوضح دور النظام ونراجع الإيجابيات الكاذبة ونسمح للطلاب يصححوا بياناتهم ونحدد مسؤول المتابعة"
      },
      {
        en: "Automatically label every flagged student without a support review",
        ar: "تصنيف كل طالب يظهر في النتائج آلياً من دون مراجعة الدعم",
        eg: "نصنف كل طالب ظهر في النتيجة آلياً من غير مراجعة للدعم"
      },
      {
        en: "Hide the prediction and provide no way to challenge data",
        ar: "إخفاء التوقع وعدم إتاحة الاعتراض على البيانات",
        eg: "نخبي التوقع وما نوفرش طريقة للاعتراض على البيانات"
      },
      {
        en: "Use historical outcomes as labels without checking access or context",
        ar: "استخدام النتائج التاريخية وسوماً من دون فحص الوصول أو السياق",
        eg: "نستخدم النتايج القديمة كعلامات من غير ما نراجع الوصول أو السياق"
      }
    ],
    answer: 0,
    explanation: {
      en: "The mini-case asks about group differences, labels and past access, benefit versus stigma, disclosure, false-positive review, data correction, and who monitors and remediates harms.",
      ar: "يسأل المثال عن الفروق بين المجموعات والوسوم وفرص الوصول السابقة والمنفعة مقابل الوصم والإفصاح ومراجعة الإيجابيات الكاذبة وتصحيح البيانات ومسؤولية المراقبة والمعالجة.",
      eg: "المثال بيسأل عن اختلاف المجموعات والعلامات وفرص الوصول القديمة وفايدة الدعم مقابل الوصم، وتوضيح النظام ومراجعة الإيجابيات الكاذبة وتصحيح البيانات ومين يتابع الأضرار ويعالجها."
    }
  },
  {
    id: "l2-checklist",
    lecture: 2,
    topic: "accountability",
    question: {
      en: "Which activity belongs in the lecture's responsible-use checklist after deployment?",
      ar: "أي نشاط يندرج ضمن قائمة الاستخدام المسؤول بعد النشر؟",
      eg: "أنهي نشاط موجود في قائمة الاستخدام المسؤول بعد النشر؟"
    },
    options: [
      {
        en: "Assume validation at launch is enough for the system's entire life",
        ar: "افتراض أن التحقق وقت الإطلاق يكفي طوال عمر النظام",
        eg: "نفترض إن التحقق وقت الإطلاق كفاية طول عمر النظام"
      },
      {
        en: "Remove records needed to trace model changes and decisions",
        ar: "حذف السجلات اللازمة لتتبع تغييرات النموذج والقرارات",
        eg: "نحذف السجلات اللي بتتبع تغييرات النموذج والقرارات"
      },
      {
        en: "Give reviewers responsibility without information or authority",
        ar: "تحميل المراجعين المسؤولية من دون معلومات أو صلاحية",
        eg: "نحمل المراجعين المسؤولية من غير معلومات أو صلاحية"
      },
      {
        en: "Monitor drift, subgroup disparities, harms, and misuse, with clear responsibility",
        ar: "مراقبة الانحراف والتفاوت بين المجموعات والأضرار وسوء الاستخدام مع تحديد المسؤولية",
        eg: "نتابع الانحراف والتفاوت بين المجموعات والأضرار وسوء الاستخدام مع تحديد المسؤول"
      }
    ],
    answer: 3,
    explanation: {
      en: "The practical checklist calls for ongoing monitoring after deployment, including drift, group disparities, harms, and misuse, alongside clear assignment of responsibility.",
      ar: "تدعو القائمة العملية إلى المراقبة المستمرة بعد النشر، بما في ذلك الانحراف والتفاوت بين المجموعات والأضرار وسوء الاستخدام، مع تحديد المسؤوليات بوضوح.",
      eg: "قائمة المراجعة بتطلب متابعة مستمرة بعد النشر تشمل الانحراف والفروق بين المجموعات والأضرار وسوء الاستخدام، مع توضيح المسؤوليات."
    }
  },
  {
    id: "l2-justice",
    lecture: 2,
    topic: "fairness",
    question: {
      en: "Why do the justice and public-safety slides caution against relying on aggregate accuracy alone?",
      ar: "لماذا تحذر شرائح العدالة والسلامة العامة من الاعتماد على الدقة الإجمالية وحدها؟",
      eg: "ليه شرائح العدالة والسلامة العامة بتحذر من الاعتماد على الدقة الإجمالية بس؟"
    },
    options: [
      {
        en: "Aggregate accuracy proves every decision is justified",
        ar: "تثبت الدقة الإجمالية أن كل قرار مبرر",
        eg: "الدقة الإجمالية بتثبت إن كل قرار مبرر"
      },
      {
        en: "Human oversight is unnecessary for high-impact decisions",
        ar: "لا حاجة إلى الإشراف البشري في القرارات عالية الأثر",
        eg: "مش محتاجين إشراف بشري في القرارات عالية التأثير"
      },
      {
        en: "False positives can have serious consequences, and overall accuracy can hide group differences",
        ar: "قد تترتب على الإيجابيات الكاذبة عواقب خطيرة، وقد تخفي الدقة الإجمالية الفروق بين المجموعات",
        eg: "الإيجابيات الكاذبة ممكن يكون ليها عواقب خطيرة، والدقة الإجمالية ممكن تخبي الفروق بين المجموعات"
      },
      {
        en: "Historical data cannot affect risk estimates",
        ar: "لا يمكن أن تؤثر البيانات التاريخية في تقديرات المخاطر",
        eg: "البيانات القديمة ما بتأثرش على تقدير المخاطر"
      }
    ],
    answer: 2,
    explanation: {
      en: "The slides warn that justice and public-safety uses can carry serious consequences, that historic policing patterns may shape results, and that high aggregate accuracy does not establish fair performance across groups.",
      ar: "تحذر الشرائح من خطورة عواقب استخدامات العدالة والسلامة العامة، ومن احتمال تأثر النتائج بأنماط الشرطة التاريخية، وتوضح أن الدقة الإجمالية المرتفعة لا تثبت الإنصاف بين المجموعات.",
      eg: "الشرائح بتحذر إن استخدام الذكاء الاصطناعي في العدالة والسلامة ممكن تكون عواقبه خطيرة، وإن أنماط الشرطة القديمة ممكن تأثر على النتايج. والدقة الإجمالية العالية ما تثبتش إن الأداء منصف بين المجموعات."
    }
  }
];
