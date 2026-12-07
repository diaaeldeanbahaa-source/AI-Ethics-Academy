(function () {
  var packs = {
    en: {
      academyDesc:
        "Study the two supplied lectures through slide-based explanations, key concepts, revision summaries, and the original PDF resources.",
      pdfUnavailable: "PDF unavailable",
      quizDesc:
        "Check your understanding with original learning questions based on topics in the supplied slides. They are not official professor-authored questions.",
      derivedObjectives: "Learning objectives derived from the supplied slides",
      objectivesIntro: "After studying this lecture, you should be able to:",
      keyIdeas: "Key ideas from the slides",
      practicalExample: "Practical example",
      revisionSummary: "Revision summary",
      labConnection: "Connect this lecture to the lab",
      sourceNote:
        "This explanation is based on the supplied lecture slides; it is not additional professor-authored material.",
      lecture01Summary:
        "Fairness, transparency, and accountability are related but distinct responsibilities. Evaluate them across data, model design, deployment, and governance; high accuracy alone does not establish fair or responsible use.",
      lecture02Summary:
        "The slides examine AI use across healthcare, employment, education, finance, justice, social media, and generative AI. Impacts depend on context, and responsible practice requires validation, understandable information, human oversight, traceability, and monitoring after deployment.",
      biasDataLabel: "Data quality",
      qualityPercent: "Label quality (%)",
      sampleCount: "Training examples",
      representationOutcome: "Hypothetical positive decision rate",
      rateGroupCompare: "Group comparison",
      sampleTotal: "Total training examples",
      imbalance: "Representation gap",
      biasRule:
        "Teaching rule: start at 72%. The underrepresented group receives a penalty of up to 40 percentage points based on the share difference; lower label quality subtracts up to 15 points from both rates. This intentionally simplified rule illustrates one possible pathway, not a real model or empirical claim.",
      resultChanges:
        "Change the sample counts or label quality to recalculate the hypothetical rates.",
      fairnessData: "Enter fictional outcome counts",
      fairnessHelp:
        "Use non-negative whole-number counts. TP/FN are actual positive cases; FP/TN are actual negative cases.",
      truePositive: "True positives (TP)",
      falseNegative: "False negatives (FN)",
      falsePositive: "False positives (FP)",
      trueNegative: "True negatives (TN)",
      calculate: "Calculate metrics",
      invalidCounts:
        "Enter whole numbers of zero or more, with at least one actual positive and one actual negative case in each group.",
      groupRates: "Rates by group",
      gap: "Absolute gap",
      percentagePoints: "percentage points",
      dpMeaning:
        "Demographic parity compares the share receiving a positive decision across groups. It does not account for actual outcomes or context.",
      eoMeaning:
        "Equal opportunity compares true-positive rates among actual positive cases. It does not capture all harms or explain why rates differ.",
      fprMeaning:
        "False-positive rate compares false alarms among actual negative cases. In high-stakes settings, false alarms can have serious effects.",
      noFairnessGuarantee:
        "A small gap on one measure does not guarantee fairness. Choose measures with affected people and the decision context; measures can conflict.",
      modelRule: "Transparent teaching rule",
      factorContribution: "Contribution to the score",
      simulatedNotService:
        "This deterministic score is a teaching simulation, not a real AI service, diagnosis, or assessment of a student.",
      chooseScenario: "Choose a scenario",
      scenarioHospital: "Hospital patient prioritization",
      scenarioEducation: "University student support",
      scenarioHiring: "Job candidate screening",
      scenarioTitle: "Decision context",
      feedbackAlternative: "A more responsible alternative",
      scenarioRisk:
        "Potential risks include uneven errors, misplaced confidence, missed context, and barriers to challenging an output.",
      scenarioPrivacy:
        "Use only necessary information, protect sensitive data, explain the system’s role, and set clear access and retention rules.",
      scenarioOversight:
        "A qualified person needs enough information, time, and authority to review, correct, or override the recommendation.",
      scenarioAlternative:
        "Pause or limit high-impact use while checking data and group outcomes, explain the system’s role, provide a review route, and monitor harms with named human responsibility.",
      questionsFromSlides:
        "Questions are original learning checks based on topics present in the supplied slides. They are not official professor-authored questions.",
      reviewMistakes: "Review mistakes",
      reviewAll: "Show all answers",
      noMistakes: "You answered every question correctly.",
      missedTopics: "Topics to review",
      principleReviewed: "Principle emphasized",
      recommendLecture01:
        "Review the lecture on fairness, transparency, accountability, and data/model/deployment/governance factors.",
      recommendLecture02:
        "Review the cross-sector examples and the practical responsible-use checklist.",
      recommendedLab: "Use the matching lab simulation to explore this topic.",
      balancedSamples:
        "The sample counts are balanced. Representation alone does not create a gap under this teaching rule.",
      changingSamples:
        "The less-represented group has a lower simulated positive decision rate under the displayed teaching rule.",
      qualityEffect:
        "Lower label quality reduces both simulated rates in this example; it does not explain all real data-quality problems.",
      progressPrivacy:
        "These statistics describe activity in this page session and reset when it reloads.",
      quizAttempt: "Quiz attempt",
      bothLectures: "Includes questions from Lectures 01 and 02.",
      scenarioHumanResponsibility:
        "The organization using the system remains responsible; qualified staff must review high-impact decisions and have authority to act.",
      activities: "Lab activities",
      activityQuizScore: "Quiz completed: ",
      reviewTopicFairness: "fairness and outcome measures",
      reviewTopicTransparency: "transparency and explanations",
      reviewTopicAccountability: "accountability and oversight",
      reviewTopicData: "data representation and quality",
      reviewTopicContext: "sector context and responsible deployment",
    },
    ar: {
      academyDesc:
        "ادرس المحاضرتين المقدمتين من خلال شروح مبنية على الشرائح ومفاهيم أساسية وملخصات للمراجعة وملفات PDF الأصلية.",
      pdfUnavailable: "ملف PDF غير متاح",
      quizDesc:
        "اختبر فهمك بأسئلة تعليمية أصلية مبنية على موضوعات الشرائح المقدمة. وهي ليست أسئلة رسمية من تأليف أستاذ المقرر.",
      derivedObjectives: "أهداف تعلم مستخلصة من الشرائح المتاحة",
      objectivesIntro: "بعد دراسة هذه المحاضرة، يُتوقع أن تكون قادراً على:",
      keyIdeas: "أفكار أساسية من الشرائح",
      practicalExample: "مثال عملي",
      revisionSummary: "ملخص للمراجعة",
      labConnection: "صلة المحاضرة بالمختبر التفاعلي",
      sourceNote:
        "هذا الشرح مبني على الشرائح المقدمة، وليس مادة إضافية من تأليف أستاذ المقرر.",
      lecture01Summary:
        "الإنصاف والشفافية والمساءلة مسؤوليات مترابطة لكنها مختلفة. ينبغي تقييمها عبر البيانات وتصميم النموذج ونشره والحوكمة؛ فالدقة المرتفعة وحدها لا تثبت الإنصاف أو الاستخدام المسؤول.",
      lecture02Summary:
        "تتناول الشرائح استخدام الذكاء الاصطناعي في الرعاية الصحية والتوظيف والتعليم والتمويل والعدالة ووسائل التواصل والذكاء الاصطناعي التوليدي. ويتوقف الأثر على السياق، ويتطلب الاستخدام المسؤول التحقق والمعلومات المفهومة والإشراف البشري والتتبع والمراقبة بعد النشر.",
      biasDataLabel: "جودة البيانات",
      qualityPercent: "جودة الوسوم (%)",
      sampleCount: "أمثلة التدريب",
      representationOutcome: "معدل القرار الإيجابي الافتراضي",
      rateGroupCompare: "مقارنة المجموعتين",
      sampleTotal: "إجمالي أمثلة التدريب",
      imbalance: "فجوة التمثيل",
      biasRule:
        "قاعدة تعليمية: نقطة البداية 72٪. تُخصم من المجموعة الأقل تمثيلاً نقاط تصل إلى 40 بحسب فرق الحصة، كما تُخصم من المعدلين نقاط تصل إلى 15 عند انخفاض جودة الوسوم. هذه قاعدة مبسطة عمداً لشرح مسار محتمل، وليست نموذجاً حقيقياً أو نتيجة تجريبية.",
      resultChanges:
        "غيّر أعداد العينات أو جودة الوسوم لإعادة حساب المعدلات الافتراضية.",
      fairnessData: "أدخل أعداد نتائج افتراضية",
      fairnessHelp:
        "استخدم أعداداً صحيحة غير سالبة. TP وFN للحالات الإيجابية فعلياً، وFP وTN للحالات السلبية فعلياً.",
      truePositive: "إيجابيات صحيحة (TP)",
      falseNegative: "سلبيات كاذبة (FN)",
      falsePositive: "إيجابيات كاذبة (FP)",
      trueNegative: "سلبيات صحيحة (TN)",
      calculate: "احسب المقاييس",
      invalidCounts:
        "أدخل أعداداً صحيحة لا تقل عن صفر، مع وجود حالة إيجابية فعلية وحالة سلبية فعلية على الأقل في كل مجموعة.",
      groupRates: "المعدلات حسب المجموعة",
      gap: "الفجوة المطلقة",
      percentagePoints: "نقطة مئوية",
      dpMeaning:
        "يقارن التكافؤ الديموغرافي نسبة من حصلوا على قرار إيجابي بين المجموعات، ولا يأخذ النتائج الفعلية أو السياق في الحسبان.",
      eoMeaning:
        "يقارن تكافؤ الفرص معدلات الإيجابيات الصحيحة بين الحالات الإيجابية فعلياً. ولا يغطي كل الأضرار أو يفسر أسباب الفروق.",
      fprMeaning:
        "يقارن معدل الإيجابيات الكاذبة الإنذارات الخاطئة بين الحالات السلبية فعلياً. وقد تكون للإنذارات الخاطئة آثار كبيرة في المجالات الحساسة.",
      noFairnessGuarantee:
        "تقارب مقياس واحد لا يضمن الإنصاف. اختر المقاييس بمراعاة الأشخاص المتأثرين وسياق القرار، فقد تتعارض المقاييس.",
      modelRule: "قاعدة تعليمية واضحة",
      factorContribution: "مساهمة العامل في الدرجة",
      simulatedNotService:
        "هذه الدرجة الحتمية محاكاة تعليمية، وليست خدمة ذكاء اصطناعي حقيقية أو تشخيصاً أو تقييماً لطالب.",
      chooseScenario: "اختر سيناريو",
      scenarioHospital: "ترتيب أولوية مراجعة المرضى",
      scenarioEducation: "دعم طلاب الجامعة",
      scenarioHiring: "فرز المرشحين للوظيفة",
      scenarioTitle: "سياق القرار",
      feedbackAlternative: "بديل أكثر مسؤولية",
      scenarioRisk:
        "تشمل المخاطر المحتملة تفاوت الأخطاء والثقة الزائدة وإغفال السياق وصعوبة الاعتراض على النتائج.",
      scenarioPrivacy:
        "استخدم المعلومات الضرورية فقط، واحمِ البيانات الحساسة، واشرح دور النظام، وحدد قواعد واضحة للوصول والاحتفاظ.",
      scenarioOversight:
        "يحتاج الشخص المختص إلى معلومات ووقت وصلاحية كافية لمراجعة التوصية أو تصحيحها أو تجاوزها.",
      scenarioAlternative:
        "أوقف الاستخدام عالي الأثر مؤقتاً أو قلّصه أثناء فحص البيانات والنتائج بين المجموعات، واشرح دور النظام، وأتح مساراً للمراجعة، وراقب الأضرار مع تحديد مسؤول بشري.",
      questionsFromSlides:
        "هذه أسئلة تعليمية أصلية مبنية على موضوعات موجودة في الشرائح المقدمة، وليست أسئلة رسمية من تأليف أستاذ المقرر.",
      reviewMistakes: "راجع الإجابات الخاطئة",
      reviewAll: "اعرض كل الإجابات",
      noMistakes: "أجبت عن كل الأسئلة إجابة صحيحة.",
      missedTopics: "موضوعات للمراجعة",
      principleReviewed: "المبدأ الذي يبرزه الاختيار",
      recommendLecture01:
        "راجع محاضرة الإنصاف والشفافية والمساءلة وعوامل البيانات والنموذج والنشر والحوكمة.",
      recommendLecture02:
        "راجع الأمثلة عبر القطاعات وقائمة الاستخدام المسؤول العملية.",
      recommendedLab: "استخدم محاكاة المختبر المرتبطة لاستكشاف هذا الموضوع.",
      balancedSamples:
        "أعداد العينات متوازنة. وفق هذه القاعدة التعليمية، لا ينتج عن التمثيل وحده تفاوت.",
      changingSamples:
        "وفق القاعدة التعليمية المعروضة، يكون معدل القرار الإيجابي الافتراضي أقل للمجموعة الأقل تمثيلاً.",
      qualityEffect:
        "تقلل جودة الوسوم المنخفضة المعدلين الافتراضيين في هذا المثال، لكنها لا تشرح كل مشكلات جودة البيانات الواقعية.",
      progressPrivacy:
        "تعرض هذه الإحصاءات نشاط الجلسة الحالية وتُصفّر عند إعادة تحميل الصفحة.",
      quizAttempt: "محاولة اختبار",
      bothLectures: "يشمل أسئلة من المحاضرتين 01 و02.",
      scenarioHumanResponsibility:
        "تظل المؤسسة المستخدمة للنظام مسؤولة، ويجب أن يراجع المختصون القرارات عالية الأثر وأن يمتلكوا صلاحية التصرف.",
      activities: "أنشطة المختبر",
      activityQuizScore: "اكتمل الاختبار: ",
      reviewTopicFairness: "الإنصاف ومقاييس النتائج",
      reviewTopicTransparency: "الشفافية والتفسيرات",
      reviewTopicAccountability: "المساءلة والإشراف",
      reviewTopicData: "تمثيل البيانات وجودتها",
      reviewTopicContext: "السياق القطاعي والنشر المسؤول",
    },
    eg: {
      academyDesc:
        "ادرس المحاضرتين اللي اتقدموا من خلال شروح مبنية على الشرائح ومفاهيم أساسية وملخصات للمراجعة وملفات PDF الأصلية.",
      pdfUnavailable: "ملف PDF مش متاح",
      quizDesc:
        "راجع فهمك بأسئلة تعليمية أصلية مبنية على موضوعات الشرائح المقدمة. مش أسئلة رسمية من تأليف أستاذ المقرر.",
      derivedObjectives: "أهداف تعلّم مستخلصة من الشرائح المتاحة",
      objectivesIntro: "بعد ما تدرس المحاضرة دي، المفروض تقدر:",
      keyIdeas: "أفكار أساسية من الشرائح",
      practicalExample: "مثال عملي",
      revisionSummary: "ملخص للمراجعة",
      labConnection: "اربط المحاضرة بالمختبر التفاعلي",
      sourceNote:
        "الشرح ده مبني على الشرائح اللي اتقدمت، ومش مادة إضافية من تأليف أستاذ المقرر.",
      lecture01Summary:
        "الإنصاف والشفافية والمساءلة مسؤوليات مرتبطة ببعض بس مختلفة. لازم نقيمها في البيانات وتصميم النموذج ونشره والحوكمة؛ الدقة العالية لوحدها ما تثبتش الإنصاف أو الاستخدام المسؤول.",
      lecture02Summary:
        "الشرائح بتعرض استخدامات الذكاء الاصطناعي في الصحة والتوظيف والتعليم والتمويل والعدالة والسوشيال ميديا والذكاء الاصطناعي التوليدي. التأثير بيعتمد على السياق، والاستخدام المسؤول محتاج تحقق ومعلومات مفهومة وإشراف بشري وتتبع ومتابعة بعد النشر.",
      biasDataLabel: "جودة البيانات",
      qualityPercent: "جودة الوسوم (%)",
      sampleCount: "أمثلة التدريب",
      representationOutcome: "معدل القرار الإيجابي الافتراضي",
      rateGroupCompare: "مقارنة المجموعتين",
      sampleTotal: "إجمالي أمثلة التدريب",
      imbalance: "فجوة التمثيل",
      biasRule:
        "قاعدة تعليمية: البداية 72٪. المجموعة الأقل تمثيلاً بيتخصم منها لحد 40 نقطة مئوية حسب فرق النسبة؛ وجودة الوسوم الأقل بتخصم لحد 15 نقطة من المعدلين. القاعدة دي مبسطة عمداً عشان تشرح طريقة محتملة، ومش نموذج حقيقي ولا نتيجة من بيانات فعلية.",
      resultChanges:
        "غيّر أعداد العينات أو جودة الوسوم عشان تعيد حساب المعدلات الافتراضية.",
      fairnessData: "اكتب أعداد نتائج افتراضية",
      fairnessHelp:
        "استخدم أعداد صحيحة من صفر أو أكتر. TP وFN للحالات الإيجابية فعلاً، وFP وTN للحالات السلبية فعلاً.",
      truePositive: "إيجابيات صحيحة (TP)",
      falseNegative: "سلبيات كاذبة (FN)",
      falsePositive: "إيجابيات كاذبة (FP)",
      trueNegative: "سلبيات صحيحة (TN)",
      calculate: "احسب المقاييس",
      invalidCounts:
        "اكتب أعداد صحيحة من صفر أو أكتر، ولازم يكون في كل مجموعة حالة إيجابية فعلية وحالة سلبية فعلية على الأقل.",
      groupRates: "المعدلات لكل مجموعة",
      gap: "الفرق المطلق",
      percentagePoints: "نقطة مئوية",
      dpMeaning:
        "التكافؤ الديموغرافي بيقارن نسبة اللي أخدوا قرار إيجابي بين المجموعات، ومش بيحسب النتائج الفعلية أو السياق.",
      eoMeaning:
        "تكافؤ الفرص بيقارن معدل الإيجابيات الصح بين الحالات الإيجابية فعلاً. لكنه مش بيغطي كل الأضرار ولا بيوضح سبب الفرق.",
      fprMeaning:
        "معدل الإيجابيات الكاذبة بيقارن الإنذارات الغلط بين الحالات السلبية فعلاً. الإنذارات الغلط ممكن يكون ليها أثر كبير في المجالات الحساسة.",
      noFairnessGuarantee:
        "تقارب مقياس واحد مش ضمان للإنصاف. اختيار المقاييس لازم يراعي الناس المتأثرين وسياق القرار؛ والمقاييس ممكن تتعارض.",
      modelRule: "قاعدة تعليمية واضحة",
      factorContribution: "مساهمة العامل في الدرجة",
      simulatedNotService:
        "الدرجة دي محاكاة تعليمية ثابتة القواعد، مش خدمة ذكاء اصطناعي حقيقية ولا تشخيص ولا تقييم لطالب.",
      chooseScenario: "اختار سيناريو",
      scenarioHospital: "ترتيب أولوية مراجعة المرضى",
      scenarioEducation: "دعم طلاب الجامعة",
      scenarioHiring: "فرز المتقدمين لوظيفة",
      scenarioTitle: "سياق القرار",
      feedbackAlternative: "بديل أكثر مسؤولية",
      scenarioRisk:
        "المخاطر المحتملة تشمل تفاوت الأخطاء والثقة الزيادة وإهمال السياق وصعوبة الاعتراض على النتيجة.",
      scenarioPrivacy:
        "استخدم المعلومات الضرورية بس، واحمي البيانات الحساسة، واشرح دور النظام، وحدد قواعد واضحة للوصول للبيانات والاحتفاظ بيها.",
      scenarioOversight:
        "المختص محتاج معلومات ووقت وصلاحية كفاية عشان يراجع التوصية أو يصححها أو يرفضها.",
      scenarioAlternative:
        "وقّف الاستخدام عالي التأثير مؤقتاً أو قلّله لحد ما تراجع البيانات والنتائج بين المجموعات، واشرح دور النظام، ووفّر طريقة للمراجعة، وتابع الأضرار وحدد مين المسؤول من البشر.",
      questionsFromSlides:
        "الأسئلة دي للمراجعة ومبنية على موضوعات موجودة في الشرائح المقدمة. مش أسئلة رسمية من تأليف أستاذ المقرر.",
      reviewMistakes: "راجع الإجابات الغلط",
      reviewAll: "اعرض كل الإجابات",
      noMistakes: "إجاباتك كلها صح.",
      missedTopics: "موضوعات محتاجة مراجعة",
      principleReviewed: "المبدأ اللي بيركز عليه الاختيار",
      recommendLecture01:
        "راجع محاضرة الإنصاف والشفافية والمساءلة، وعوامل البيانات والنموذج والنشر والحوكمة.",
      recommendLecture02:
        "راجع أمثلة القطاعات المختلفة وقائمة الاستخدام المسؤول العملية.",
      recommendedLab: "جرّب محاكاة المعمل المرتبطة بالموضوع ده.",
      balancedSamples:
        "أعداد العينات متوازنة. حسب القاعدة التعليمية دي، التمثيل لوحده مش بيعمل فرق.",
      changingSamples:
        "حسب القاعدة التعليمية المعروضة، معدل القرار الإيجابي الافتراضي أقل للمجموعة الأقل تمثيلاً.",
      qualityEffect:
        "جودة الوسوم الأقل بتقلل المعدلين الافتراضيين في المثال ده، لكنها مش بتشرح كل مشاكل جودة البيانات الحقيقية.",
      progressPrivacy:
        "الإحصاءات دي لنشاط الجلسة الحالية وبتتمسح لما الصفحة تتعملها إعادة تحميل.",
      quizAttempt: "محاولة اختبار",
      bothLectures: "فيه أسئلة من المحاضرتين 01 و02.",
      scenarioHumanResponsibility:
        "المؤسسة اللي بتستخدم النظام تفضل مسؤولة، ولازم المختصين يراجعوا القرارات عالية التأثير ويبقى عندهم صلاحية يتصرفوا.",
      activities: "أنشطة المعمل",
      activityQuizScore: "الاختبار اكتمل: ",
      reviewTopicFairness: "الإنصاف ومقاييس النتائج",
      reviewTopicTransparency: "الشفافية والتفسيرات",
      reviewTopicAccountability: "المساءلة والإشراف",
      reviewTopicData: "تمثيل البيانات وجودتها",
      reviewTopicContext: "سياق المجال والنشر المسؤول",
    },
  };
  Object.keys(packs).forEach(function (language) {
    Object.assign(window.AEA_TRANSLATIONS[language], packs[language]);
  });
})();
