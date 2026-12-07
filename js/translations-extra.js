(function () {
  var x = {
    en: {
      fairnessTag: "Fairness",
      transparencyTag: "Transparency",
      privacyTag: "Privacy",
      accountabilityTag: "Accountability",
      humanCentered: "Human-centered by design",
      pathEyebrow: "A clear path",
      pathTitle: "Learn, explore, evaluate.",
      pathDesc:
        "Build understanding through a thoughtful mix of course materials and hands-on inquiry.",
      toolsEyebrow: "Four interactive tools",
      curiousEyebrow: "Curious by design",
      caseStudy: "Case study",
      decisionThreshold: "Fictional decision threshold",
      modePracticeDesc:
        "Answer one question at a time and get immediate feedback.",
      modeExamDesc:
        "Answer a randomized set of questions before the timer ends.",
      modeAllDesc: "A randomized mix of examples from both lecture sets.",
      termBias: "Algorithmic bias",
      termQuality: "Data quality",
      termSampling: "Sampling bias",
      termRepresentation: "Representation",
      termMitigation: "Bias mitigation",
      termBiasDesc:
        "Repeated patterns in automated outcomes can affect groups differently.",
      termQualityDesc:
        "Check data for missing, inaccurate, or inconsistent information.",
      termSamplingDesc:
        "Ask whether selected examples represent the intended population.",
      termRepresentationDesc:
        "Consider whose experiences are included and who is missing.",
      termMitigationDesc:
        "Test, revise, and monitor while keeping people responsible.",
      aboutPoint1:
        "Educational simulations use fictional examples and transparent rules.",
      aboutPoint2:
        "Course content is clearly marked until official materials are supplied.",
      aboutPoint3: "Progress and preferences stay temporary in page memory.",
      privacyDetail:
        "Consider limiting access to sensitive data and clearly explaining the system’s role.",
      pdfAvailable: "Available",
      objectivesPlaceholder:
        "Specific objectives were not labeled in the supplied slides. Add the approved objectives here when confirmed.",
    },
    ar: {
      fairnessTag: "الإنصاف",
      transparencyTag: "الشفافية",
      privacyTag: "الخصوصية",
      accountabilityTag: "المساءلة",
      humanCentered: "يراعي الإنسان في تصميمه",
      pathEyebrow: "مسار واضح",
      pathTitle: "تعلّم، واستكشف، وقيّم.",
      pathDesc: "كوّن فهماً عبر مواد تعليمية مختارة واستكشاف عملي.",
      toolsEyebrow: "أربع أدوات تفاعلية",
      curiousEyebrow: "التعلّم يبدأ بالفضول",
      caseStudy: "دراسة حالة",
      decisionThreshold: "عتبة قرار افتراضية",
      modePracticeDesc: "أجب عن سؤال واحد في كل مرة واحصل على ملاحظات فورية.",
      modeExamDesc: "أجب عن مجموعة عشوائية من الأسئلة قبل انتهاء المؤقت.",
      modeAllDesc: "مزيج عشوائي من أمثلة مجموعتي المحاضرتين.",
      termBias: "التحيز الخوارزمي",
      termQuality: "جودة البيانات",
      termSampling: "تحيز أخذ العينات",
      termRepresentation: "التمثيل",
      termMitigation: "التخفيف من التحيز",
      termBiasDesc:
        "قد تؤثر الأنماط المتكررة في النتائج الآلية في المجموعات بطرق مختلفة.",
      termQualityDesc:
        "افحص البيانات بحثاً عن معلومات مفقودة أو غير دقيقة أو غير متسقة.",
      termSamplingDesc:
        "تحقق مما إذا كانت الأمثلة المختارة تمثل المجتمع المستهدف.",
      termRepresentationDesc:
        "تأمل تجارب من شملتهم البيانات والفئات الغائبة عنها.",
      termMitigationDesc: "اختبر وعدّل وراقب مع إبقاء المسؤولية لدى البشر.",
      aboutPoint1: "تستخدم المحاكاة التعليمية أمثلة افتراضية وقواعد واضحة.",
      aboutPoint2: "يُشار بوضوح إلى المحتوى حتى توفر المواد الرسمية.",
      aboutPoint3: "يبقى التقدم والتفضيلات مؤقتين في ذاكرة الصفحة.",
      privacyDetail:
        "ينبغي الحد من الوصول إلى البيانات الحساسة وتوضيح دور النظام.",
      pdfAvailable: "متاح",
      objectivesPlaceholder:
        "لم تُحدّد أهداف تعلم صريحة في الشرائح المتاحة. يمكن إضافة الأهداف المعتمدة بعد تأكيدها.",
    },
    eg: {
      fairnessTag: "الإنصاف",
      transparencyTag: "الوضوح",
      privacyTag: "الخصوصية",
      accountabilityTag: "المساءلة",
      humanCentered: "مصمم مع مراعاة الناس",
      pathEyebrow: "طريق واضح",
      pathTitle: "اتعلّم، استكشف، وقيّم.",
      pathDesc: "كوّن فهمك بمزيج مناسب من المواد التعليمية والتجربة العملية.",
      toolsEyebrow: "أربع أدوات تفاعلية",
      curiousEyebrow: "التعلّم بيبدأ بالفضول",
      caseStudy: "دراسة حالة",
      decisionThreshold: "حد قرار افتراضي",
      modePracticeDesc: "جاوب على سؤال كل مرة وخد ملاحظة فوراً.",
      modeExamDesc: "جاوب على مجموعة أسئلة عشوائية قبل ما الوقت يخلص.",
      modeAllDesc: "مزيج عشوائي من أمثلة المحاضرتين.",
      termBias: "التحيز الخوارزمي",
      termQuality: "جودة البيانات",
      termSampling: "تحيز العينة",
      termRepresentation: "التمثيل",
      termMitigation: "تقليل التحيز",
      termBiasDesc:
        "الأنماط المتكررة في النتايج الآلية ممكن تأثر على المجموعات بشكل مختلف.",
      termQualityDesc:
        "راجع البيانات عشان تلاقي الناقص أو الغلط أو غير المتناسق.",
      termSamplingDesc:
        "اتأكد إن الأمثلة المختارة بتمثل الناس أو الحالات المقصودة.",
      termRepresentationDesc:
        "فكر مين تجاربه موجودة في البيانات ومين مش موجود.",
      termMitigationDesc: "اختبر وعدّل وتابع، وخلي المسؤولية على البشر.",
      aboutPoint1: "المحاكاة التعليمية بتستخدم أمثلة افتراضية وقواعد واضحة.",
      aboutPoint2: "المحتوى موضح إنه مؤقت لحد ما المواد الرسمية تتوفر.",
      aboutPoint3: "التقدم والتفضيلات بيفضلوا مؤقتين في ذاكرة الصفحة.",
      privacyDetail:
        "الأفضل نقلل الوصول للبيانات الحساسة ونشرح دور النظام بوضوح.",
      pdfAvailable: "متاح",
      objectivesPlaceholder:
        "الشرائح المتاحة ما حددتش أهداف تعلم واضحة. نضيف الأهداف المعتمدة لما يتم تأكيدها.",
    },
  };
  Object.keys(x).forEach(function (l) {
    Object.assign(window.AEA_TRANSLATIONS[l], x[l]);
  });
})();
