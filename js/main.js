(function () {
  var page = "home",
    quizTimer = null;
  // Resolve the deployment root once from the document that booted the app.
  // A leading pathname keeps links valid after SPA navigation changes the URL
  // from /index.html to /pages/*.html, including GitHub Pages repo subpaths.
  window.AEA_BASE = new URL(
    document.body.dataset.base || "./",
    location.href,
  ).pathname;
  window.AEA_SET_PAGE_FROM_PATH = function () {
    var p = location.pathname.split("/").pop() || "index.html";
    page = p === "index.html" ? "home" : p.replace(/\.html$/, "");
    if (!page) page = "home";
  };
  function navLink(path, label, key) {
    var pathKey =
      path === "ai-lab"
        ? "lab"
        : path.startsWith("lecture-")
          ? "lecturePrefix"
          : path;
    var text =
      label ||
      (path.startsWith("lecture-")
        ? AEA_T(pathKey) + " " + path.slice(-2)
        : AEA_T(key || pathKey));
    return (
      '<a data-route href="' +
      AEA_ESCAPE(AEA_PATH(path)) +
      '" ' +
      (page === path ? 'aria-current="page"' : "") +
      ">" +
      AEA_ESCAPE(text) +
      "</a>"
    );
  }
  function header() {
    return (
      '<header class="site-header"><div class="container nav-wrap"><a class="brand" data-route href="' +
      AEA_PATH("home") +
      '"><img class="brand-logo" src="' +
      AEA_ASSET("assets/images/ai-ethics-logo.png") +
      '" alt="" aria-hidden="true" /><span>' +
      AEA_T("brand") +
      '</span></a><nav class="nav-links" id="primary-nav" aria-label="' +
      AEA_T("quickLinks") +
      '">' +
      navLink("home", null, "home") +
      navLink("academy", null, "academy") +
      navLink("ai-lab", null, "lab") +
      navLink("quizzes", null, "quizzes") +
      navLink("dashboard", null, "dashboard") +
      navLink("about", null, "about") +
      '</nav><div class="nav-actions"><label class="visually-hidden" for="lang-picker">' +
      AEA_T("language") +
      '</label><select class="language-select" id="lang-picker" aria-label="' +
      AEA_T("language") +
      '"><option value="en" ' +
      (AEA_STATE.lang === "en" ? "selected" : "") +
      '>English</option><option value="ar" ' +
      (AEA_STATE.lang === "ar" ? "selected" : "") +
      '>العربية</option><option value="eg" ' +
      (AEA_STATE.lang === "eg" ? "selected" : "") +
      '>مصري</option></select><button class="icon-button" type="button" data-action="theme" aria-label="' +
      AEA_T("theme") +
      '" title="' +
      AEA_T("theme") +
      '">' +
      (AEA_STATE.theme === "dark" ? "☼" : "☾") +
      '</button><button class="menu-button" type="button" data-action="menu" aria-expanded="false" aria-controls="primary-nav" aria-label="' +
      AEA_T("menu") +
      '">☰</button></div></div></header>'
    );
  }
  function footer() {
    return (
      '<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" data-route href="' +
      AEA_PATH("home") +
      '"><img class="brand-logo" src="' +
      AEA_ASSET("assets/images/ai-ethics-logo.png") +
      '" alt="" aria-hidden="true" /><span>' +
      AEA_T("brand") +
      '</span></a><p style="max-width:360px;margin-top:15px">' +
      AEA_T("footerDesc") +
      "</p></div><div><h3>" +
      AEA_T("quickLinks") +
      '</h3><div class="footer-links">' +
      navLink("academy") +
      navLink("ai-lab") +
      navLink("quizzes") +
      navLink("dashboard") +
      "</div></div><div><h3>" +
      AEA_T("learning") +
      '</h3><div class="footer-links">' +
      navLink("glossary") +
      navLink("about") +
      navLink("lecture-01") +
      navLink("lecture-02") +
      '</div></div></div><div class="copyright">© ' +
      new Date().getFullYear() +
      " " +
      AEA_T("brand") +
      " · " +
      AEA_T("copyright") +
      "</div></div></footer>"
    );
  }
  function pageHero(title, desc, eyebrow) {
    return (
      '<section class="page-hero"><div class="container reveal"><span class="eyebrow">' +
      (eyebrow || "AI ETHICS ACADEMY") +
      "</span><h1>" +
      title +
      "</h1><p>" +
      desc +
      "</p></div></section>"
    );
  }
  function home() {
    return (
      '<main id="main-content"><section class="hero"><div class="container hero-grid"><div class="hero-copy reveal"><span class="eyebrow">' +
      AEA_T("homeEyebrow") +
      "</span><h1><span>" +
      AEA_T("slogan") +
      "</span></h1><p>" +
      AEA_T("heroDesc") +
      '</p><div class="row" style="margin-top:26px"><a class="button" data-route href="' +
      AEA_PATH("academy") +
      '">' +
      AEA_T("start") +
      ' <span aria-hidden="true">→</span></a><a class="button secondary" data-route href="' +
      AEA_PATH("ai-lab") +
      '">' +
      AEA_T("exploreLab") +
      '</a></div></div><div class="hero-art" aria-label="' +
      AEA_T("aiVisual") +
      '"><div class="orbit"></div><span class="orbit-tag tag-one">⚖️ ' +
      AEA_T("fairnessTag") +
      '</span><span class="orbit-tag tag-two">◈ ' +
      AEA_T("transparencyTag") +
      '</span><span class="orbit-tag tag-three">◎ ' +
      AEA_T("privacyTag") +
      '</span><span class="orbit-tag tag-four">✦ ' +
      AEA_T("accountabilityTag") +
      '</span><div class="core-card float-slow"><div class="core-icon"><img class="core-icon-logo" src="' +
      AEA_ASSET("assets/images/ai-ethics-logo.png") +
      '" alt="" aria-hidden="true" /></div><strong>AI <span style="color:#ad9bff">+</span> ' +
      AEA_T("ethicsLabel") +
      '</strong><p class="small" style="margin:6px 0 0">' +
      AEA_T("humanCentered") +
      '</p></div></div></div></section><section class="section"><div class="container"><div class="section-heading"><span class="eyebrow">' +
      AEA_T("pathEyebrow") +
      "</span><h2>" +
      AEA_T("pathTitle") +
      "</h2><p>" +
      AEA_T("pathDesc") +
      '</p></div><div class="grid three-col"><article class="card"><div class="card-icon">◫</div><h3>' +
      AEA_T("learn") +
      "</h3><p>" +
      AEA_T("learnDesc") +
      '</p><a class="card-link" data-route href="' +
      AEA_PATH("academy") +
      '">' +
      AEA_T("openAcademy") +
      ' →</a></article><article class="card"><div class="card-icon">⌘</div><h3>' +
      AEA_T("explore") +
      "</h3><p>" +
      AEA_T("exploreDesc") +
      '</p><a class="card-link" data-route href="' +
      AEA_PATH("ai-lab") +
      '">' +
      AEA_T("openLab") +
      ' →</a></article><article class="card"><div class="card-icon">✓</div><h3>' +
      AEA_T("evaluate") +
      "</h3><p>" +
      AEA_T("evaluateDesc") +
      '</p><a class="card-link" data-route href="' +
      AEA_PATH("quizzes") +
      '">' +
      AEA_T("takeQuiz") +
      ' →</a></article></div></div></section><section class="section-tight"><div class="container grid two-col"><article class="card"><span class="eyebrow">' +
      AEA_T("courseMaterials") +
      "</span><h2>" +
      AEA_T("academyTitle") +
      "</h2><p>" +
      AEA_T("academyDesc") +
      '</p><a class="button secondary" data-route href="' +
      AEA_PATH("academy") +
      '">' +
      AEA_T("openAcademy") +
      '</a></article><article class="card" style="background:linear-gradient(145deg,var(--surface),color-mix(in srgb,var(--violet) 18%,var(--surface)))"><span class="eyebrow">' +
      AEA_T("toolsEyebrow") +
      "</span><h2>" +
      AEA_T("labTitle") +
      "</h2><p>" +
      AEA_T("labDesc") +
      '</p><a class="button violet" data-route href="' +
      AEA_PATH("ai-lab") +
      '">' +
      AEA_T("exploreLab") +
      '</a></article></div></section><section class="section"><div class="container"><div class="section-heading"><span class="eyebrow">' +
      AEA_T("curiousEyebrow") +
      "</span><h2>" +
      AEA_T("aboutTitle") +
      "</h2><p>" +
      AEA_T("aboutDesc") +
      '</p></div><div class="row"><a class="button secondary" data-route href="' +
      AEA_PATH("glossary") +
      '">' +
      AEA_T("viewGlossary") +
      '</a><a class="button secondary" data-route href="' +
      AEA_PATH("about") +
      '">' +
      AEA_T("more") +
      "</a></div></div></section></main>"
    );
  }
  function academy() {
    return (
      '<main id="main-content">' +
      pageHero(
        AEA_T("academyTitle"),
        AEA_T("academyDesc"),
        "" + AEA_T("courseMaterials") + "",
      ) +
      '<section class="section-tight"><div class="container"><div class="grid two-col" style="margin-top:22px">' +
      window.AEA_LECTURES.map(function (l) {
        return (
          '<article class="card"><div class="lecture-number">' +
          l.number +
          '</div><span class="badge available">● ' +
          AEA_T("available") +
          '</span><h2 style="margin-top:18px">' +
          AEA_LANG_TEXT(l.title) +
          "</h2><p>" +
          AEA_LANG_TEXT(l.description) +
          '</p><a class="button" data-route href="' +
          AEA_PATH(l.id) +
          '">' +
          AEA_T("more") +
          ' →</a><div class="resource-row" style="margin-top:18px"><div><strong>' +
          AEA_ESCAPE(l.pdf) +
          '</strong><div class="small muted">PDF · ' +
          AEA_T("pdfAvailable") +
          '</div></div><span class="badge available" data-pdf-status>' +
          AEA_T("status") +
          ": " +
          AEA_T("available") +
          '</span></div><div class="row" style="margin-top:12px"><a class="button small-button secondary" data-pdf-view href="' +
          AEA_ESCAPE(AEA_ASSET("assets/documents/" + l.pdf)) +
          '" target="_blank" rel="noopener">' +
          AEA_T("viewPdf") +
          '</a><a class="button small-button" data-pdf-download href="' +
          AEA_ESCAPE(AEA_ASSET("assets/documents/" + l.pdf)) +
          '" download="' +
          AEA_ESCAPE(l.pdf) +
          '">' +
          AEA_T("download") +
          '</a></div><p class="small" data-pdf-note hidden>' +
          AEA_T("pdfMissing") +
          "</p></article>"
        );
      }).join("") +
      '</div></div></section><section class="section-tight"><div class="container card"><h2>' +
      AEA_T("glossaryTitle") +
      "</h2><p>" +
      AEA_T("glossaryDesc") +
      '</p><a class="button secondary" data-route href="' +
      AEA_PATH("glossary") +
      '">' +
      AEA_T("viewGlossary") +
      "</a></div></section></main>"
    );
  }
  function lecture(id) {
    var n = id === "lecture-01" ? 0 : 1,
      l = window.AEA_LECTURES[n],
      other = window.AEA_LECTURES[1 - n],
      pdfPath = AEA_ASSET("assets/documents/" + l.pdf),
      detail = window.AEA_LECTURE_DETAILS[id],
      termKeys = {
        Fairness: "termFairness",
        Transparency: "termTransparency",
        Accountability: "termAccountability",
        "Clinical risk prediction": "termClinicalRisk",
        "Diagnosis support": "termDiagnosis",
        "Medical imaging": "termImaging",
        "Resource allocation": "termResource",
      };
    return (
      '<main id="main-content">' +
      pageHero(
        AEA_LANG_TEXT(l.title),
        AEA_LANG_TEXT(l.description),
        AEA_T("lecturePrefix") + " " + l.number,
      ) +
      '<section class="section-tight"><div class="container grid two-col"><div class="stack"><article class="card"><h2>' +
      AEA_T("contentArea") +
      "</h2><p>" +
      AEA_LANG_TEXT(l.description) +
      '</p><p class="small muted">' +
      AEA_T("sourceNote") +
      '</p><hr class="rule"><h3>' +
      AEA_T("derivedObjectives") +
      "</h3><p>" +
      AEA_T("objectivesIntro") +
      "</p><ul>" +
      detail.objectives
        .map(function (objective) {
          return "<li>" + AEA_LANG_TEXT(objective) + "</li>";
        })
        .join("") +
      "</ul><h3>" +
      AEA_T("keyIdeas") +
      "</h3>" +
      detail.sections
        .map(function (section) {
          return (
            "<h4>" +
            AEA_LANG_TEXT(section.title) +
            "</h4><p>" +
            AEA_LANG_TEXT(section.body) +
            "</p>"
          );
        })
        .join("") +
      '<div class="notice subtle"><strong>' +
      AEA_T("practicalExample") +
      "</strong><p>" +
      AEA_LANG_TEXT(detail.example) +
      "</p></div><h3>" +
      AEA_T("revisionSummary") +
      "</h3><p>" +
      AEA_T(id === "lecture-01" ? "lecture01Summary" : "lecture02Summary") +
      "</p><h3>" +
      AEA_T("labConnection") +
      "</h3><p>" +
      AEA_LANG_TEXT(detail.lab) +
      '</p><a class="button small-button secondary" data-route href="' +
      AEA_PATH(id === "lecture-01" ? "bias-simulator" : "ethical-scenarios") +
      '">' +
      AEA_T("recommendedLab") +
      " →</a><h3>" +
      AEA_T("terms") +
      "</h3><ul>" +
      l.terms
        .map(function (term) {
          return "<li>" + AEA_T(termKeys[term] || term) + "</li>";
        })
        .join("") +
      '</ul></article><div class="row"><a class="button secondary" data-route href="' +
      AEA_PATH(other.id) +
      '">← ' +
      AEA_T(n === 0 ? "next" : "previous") +
      ": " +
      AEA_LANG_TEXT(other.title) +
      '</a><a class="button secondary" data-route href="' +
      AEA_PATH("academy") +
      '">' +
      AEA_T("returnAcademy") +
      '</a><button class="button small-button" data-action="complete-lecture" data-id="' +
      l.id +
      '">' +
      (AEA_STATE.completedLectures.includes(l.id)
        ? AEA_T("reviewed")
        : AEA_T("markReviewed")) +
      '</button></div></div><aside class="card"><h2>' +
      AEA_T("pdfResources") +
      '</h2><div class="resource-row"><div><strong>' +
      AEA_ESCAPE(l.pdf) +
      '</strong><div class="small muted">PDF · ' +
      AEA_T("pdfAvailable") +
      '</div></div><span class="badge available" data-pdf-status>' +
      AEA_T("status") +
      ": " +
      AEA_T("available") +
      '</span></div><div class="row" style="margin-top:13px"><a data-pdf-view class="button small-button secondary" href="' +
      pdfPath +
      '" target="_blank" rel="noopener">' +
      AEA_T("viewPdf") +
      '</a><a data-pdf-download class="button small-button" href="' +
      pdfPath +
      '" download="' +
      AEA_ESCAPE(l.pdf) +
      '">' +
      AEA_T("download") +
      '</a></div><p class="small" data-pdf-note hidden>' +
      AEA_T("pdfMissing") +
      "</p></aside></div></section></main>"
    );
  }
  function labHome() {
    var tools = [
      ["bias-simulator", "bias", "biasDesc", "◉"],
      ["fairness-checker", "fairness", "fairnessDesc", "◷"],
      ["xai-explorer", "xai", "xaiDesc", "⌕"],
      ["ethical-scenarios", "scenarios", "scenarioDesc", "⚖"],
    ];
    return (
      '<main id="main-content">' +
      pageHero(
        AEA_T("labTitle"),
        AEA_T("labDesc"),
        "" + AEA_T("interactiveLab") + "",
      ) +
      '<section class="section-tight"><div class="container"><div class="notice info"><strong>' +
      AEA_T("fictionalNotice") +
      '</strong></div><div class="grid two-col" style="margin-top:20px">' +
      tools
        .map(function (x) {
          return (
            '<article class="card"><div class="card-icon">' +
            x[3] +
            "</div><h2>" +
            AEA_T(x[1]) +
            "</h2><p>" +
            AEA_T(x[2]) +
            '</p><a class="button secondary" data-route href="' +
            AEA_PATH(x[0]) +
            '">' +
            AEA_T("more") +
            " →</a></article>"
          );
        })
        .join("") +
      "</div></div></section></main>"
    );
  }
  function bars(items) {
    return (
      '<div class="bar-list">' +
      items
        .map(function (x) {
          return (
            '<div class="bar-row"><span>' +
            x[0] +
            '</span><div class="bar-track"><div class="bar-fill" style="width:' +
            Math.max(0, Math.min(100, x[1])) +
            '%"></div></div><strong>' +
            AEA_NUM(x[1]) +
            "%</strong></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function bias() {
    var formValues = AEA_STATE.formValues || {};
    return (
      '<main id="main-content">' +
      pageHero(AEA_T("bias"), AEA_T("biasDesc"), AEA_T("labOne")) +
      '<section class="section-tight"><div class="container"><div class="notice info">' +
      AEA_T("fictionalNotice") +
      '</div><div class="tool-layout" style="margin-top:18px"><section class="card control-panel"><h2>' +
      AEA_T("representation") +
      '</h2><div class="field"><label for="bias-a">' +
      AEA_T("groupA") +
      " · " +
      AEA_T("sampleCount") +
      '</label><input id="bias-a" type="number" min="10" max="1000" step="1" value="' +
      AEA_ESCAPE(formValues["bias-a"] || "180") +
      '"></div><div class="field"><label for="bias-b">' +
      AEA_T("groupB") +
      " · " +
      AEA_T("sampleCount") +
      '</label><input id="bias-b" type="number" min="10" max="1000" step="1" value="' +
      AEA_ESCAPE(formValues["bias-b"] || "60") +
      '"></div><div class="field"><label for="bias-quality">' +
      AEA_T("qualityPercent") +
      '</label><input id="bias-quality" type="range" min="0" max="100" value="' +
      AEA_ESCAPE(formValues["bias-quality"] || "80") +
      '"><output id="bias-quality-out" for="bias-quality">80%</output></div><button class="button secondary" data-action="reset-bias">' +
      AEA_T("reset") +
      '</button></section><section class="card result-panel"><h2>' +
      AEA_T("positiveRate") +
      '</h2><div id="bias-results" aria-live="polite"></div></section></div><div class="grid three-col" style="margin-top:18px">' +
      [
        "termBias",
        "termQuality",
        "termSampling",
        "termRepresentation",
        "termMitigation",
      ]
        .map(function (k) {
          return (
            '<div class="card"><strong>' +
            AEA_T(k) +
            '</strong><p class="small">' +
            AEA_T(k + "Desc") +
            "</p></div>"
          );
        })
        .join("") +
      "</div></div></section></main>"
    );
  }
  function fairness() {
    var formValues = AEA_STATE.formValues || {};
    return (
      '<main id="main-content">' +
      pageHero(AEA_T("fairness"), AEA_T("fairnessDesc"), AEA_T("labTwo")) +
      '<section class="section-tight"><div class="container"><div class="notice info">' +
      AEA_T("fictionalNotice") +
      '</div><form id="fairness-form" class="card" style="margin-top:18px" novalidate><h2>' +
      AEA_T("fairnessData") +
      '</h2><p class="small muted">' +
      AEA_T("fairnessHelp") +
      '</p><div class="grid two-col">' +
      ["A", "B"]
        .map(function (group) {
          return (
            '<fieldset class="card"><legend>' +
            AEA_T(group === "A" ? "groupA" : "groupB") +
            "</legend>" +
            [
              ["tp", "truePositive", 72],
              ["fn", "falseNegative", 18],
              ["fp", "falsePositive", 12],
              ["tn", "trueNegative", 98],
            ]
              .map(function (field) {
                return (
                  '<div class="field"><label for="fairness-' +
                  group.toLowerCase() +
                  "-" +
                  field[0] +
                  '">' +
                  AEA_T(field[1]) +
                  '</label><input id="fairness-' +
                  group.toLowerCase() +
                  "-" +
                  field[0] +
                  '" type="number" min="0" max="1000000" step="1" value="' +
                  AEA_ESCAPE(
                    formValues[
                      "fairness-" + group.toLowerCase() + "-" + field[0]
                    ] !== undefined
                      ? formValues[
                          "fairness-" + group.toLowerCase() + "-" + field[0]
                        ]
                      : String(
                          group === "A"
                            ? field[2]
                            : { tp: 48, fn: 32, fp: 24, tn: 96 }[field[0]],
                        ),
                  ) +
                  '" inputmode="numeric" required></div>'
                );
              })
              .join("") +
            "</fieldset>"
          );
        })
        .join("") +
      '</div><button class="button" type="submit">' +
      AEA_T("calculate") +
      '</button><div id="fairness-result" aria-live="polite" style="margin-top:20px"></div>' +
      '<div class="notice" style="margin-top:12px">' +
      AEA_T("noFairnessGuarantee") +
      "</div></form></div></section></main>"
    );
  }
  function xai() {
    var formValues = AEA_STATE.formValues || {},
      att = Number(
        formValues["xai-att"] ||
          document.querySelector("#xai-att")?.value ||
          78,
      ),
      pr = Number(
        formValues["xai-practice"] ||
          document.querySelector("#xai-practice")?.value ||
          3,
      ),
      support = Number(
        formValues["xai-support"] ||
          document.querySelector("#xai-support")?.value ||
          0,
      );
    var prediction = window.AEA_SIMULATIONS.explainableScore(att, pr, support),
      score = prediction.score;
    return (
      '<main id="main-content">' +
      pageHero(AEA_T("xai"), AEA_T("xaiDesc"), AEA_T("labThree")) +
      '<section class="section-tight"><div class="container"><div class="notice info">' +
      AEA_T("fictionalNotice") +
      '</div><div class="tool-layout" style="margin-top:18px"><div class="card control-panel"><h2>' +
      AEA_T("studentExample") +
      '</h2><div class="field"><label for="xai-att">' +
      AEA_T("attendance") +
      ' <output id="att-out" for="xai-att">' +
      att +
      '</output></label><input id="xai-att" type="range" min="0" max="100" value="' +
      att +
      '"></div><div class="field"><label for="xai-practice">' +
      AEA_T("practice") +
      ' <output id="practice-out" for="xai-practice">' +
      pr +
      '</output></label><input id="xai-practice" type="range" min="0" max="8" value="' +
      pr +
      '"></div><div class="field"><label for="xai-support">' +
      AEA_T("support") +
      '</label><select id="xai-support"><option value="0" ' +
      (!support ? "selected" : "") +
      ">" +
      AEA_T("off") +
      '</option><option value="1" ' +
      (support ? "selected" : "") +
      ">" +
      AEA_T("on") +
      '</option></select></div></div><div class="card result-panel" id="xai-results" aria-live="polite"><h2>' +
      AEA_T("prediction") +
      '</h2><div class="stat-card"><div class="stat-value" id="xai-score">' +
      score +
      ' / 100</div><div class="progress-track"><span style="width:' +
      score +
      '%" id="xai-score-bar"></span></div><p>' +
      AEA_T("explanation") +
      '</p><p class="small">' +
      AEA_T("modelRule") +
      ": " +
      AEA_T("logicFormula") +
      '</p></div><h3 style="margin-top:20px">' +
      AEA_T("factorContribution") +
      "</h3>" +
      '<div id="xai-factor-bars">' +
      bars([
        [AEA_T("attendance"), prediction.contributions.attendance],
        [AEA_T("practice"), prediction.contributions.practice],
        [AEA_T("support"), prediction.contributions.support],
      ]) +
      "</div>" +
      '<div class="notice">' +
      AEA_T("simulatedNotService") +
      " " +
      AEA_T("modelLimit") +
      "</div></div></div></div></section></main>"
    );
  }
  function scenarios() {
    var s =
        window.AEA_SCENARIOS.find(function (item) {
          return item.id === AEA_STATE.scenarioId;
        }) || window.AEA_SCENARIOS[0],
      selected = AEA_STATE.scenarioChoice,
      chosen = s.options.find(function (option) {
        return option.id === selected;
      }),
      scenarioLabels = {
        hospital: "scenarioHospital",
        education: "scenarioEducation",
        hiring: "scenarioHiring",
      };
    return (
      '<main id="main-content">' +
      pageHero(AEA_T("scenarios"), AEA_T("scenarioDesc"), AEA_T("labFour")) +
      '<section class="section-tight"><div class="container"><div class="notice info">' +
      AEA_T("fictionalNotice") +
      '</div><article class="card" style="margin-top:18px"><span class="eyebrow">' +
      AEA_T("caseStudy") +
      '</span><div class="field"><label for="scenario-select">' +
      AEA_T("chooseScenario") +
      '</label><select id="scenario-select">' +
      window.AEA_SCENARIOS.map(function (item) {
        return (
          '<option value="' +
          item.id +
          '" ' +
          (item.id === s.id ? "selected" : "") +
          ">" +
          AEA_T(scenarioLabels[item.id]) +
          "</option>"
        );
      }).join("") +
      "</select></div><h2>" +
      AEA_T("scenarioTitle") +
      "</h2><p>" +
      AEA_ESCAPE(AEA_LANG_TEXT(s.summary)) +
      "</p><h3>" +
      AEA_T("chooseAction") +
      '</h3><div class="stack">' +
      s.options
        .map(function (o) {
          return (
            '<button class="scenario-option" aria-pressed="' +
            (o.id === selected) +
            '" data-scenario-choice="' +
            o.id +
            '"><strong>' +
            AEA_ESCAPE(AEA_LANG_TEXT(o.label)) +
            "</strong></button>"
          );
        })
        .join("") +
      "</div>" +
      (chosen
        ? '<div class="feedback ' +
          (chosen.score >= 2 ? "success" : "error") +
          '"><h3>' +
          AEA_T("ethicalImplications") +
          "</h3><p>" +
          AEA_ESCAPE(AEA_LANG_TEXT(chosen.feedback)) +
          "</p><p><strong>" +
          AEA_T("principleReviewed") +
          ":</strong> " +
          AEA_T(
            "reviewTopic" +
              chosen.principle.charAt(0).toUpperCase() +
              chosen.principle.slice(1),
          ) +
          "</p><h3>" +
          AEA_T("risk") +
          "</h3><p>" +
          AEA_T("scenarioRisk") +
          "</p><p><strong>" +
          AEA_T("humanResponsibility") +
          ":</strong> " +
          AEA_T("scenarioHumanResponsibility") +
          "</p><p><strong>" +
          AEA_T("privacy") +
          ":</strong> " +
          AEA_T("scenarioPrivacy") +
          "</p><p><strong>" +
          AEA_T("oversight") +
          ":</strong> " +
          AEA_T("scenarioOversight") +
          "</p><p><strong>" +
          AEA_T("suggested") +
          ":</strong> " +
          AEA_T("scenarioAlternative") +
          "</p></div>"
        : "") +
      "</article></div></section></main>"
    );
  }
  function quizzes() {
    return (
      '<main id="main-content">' +
      pageHero(
        AEA_T("quizTitle"),
        AEA_T("quizDesc"),
        "" + AEA_T("knowledgeChecks") + "",
      ) +
      '<section class="section-tight"><div class="container"><div class="notice">' +
      AEA_T("questionsFromSlides") +
      '</div><h2 style="margin-top:24px">' +
      AEA_T("quizModes") +
      '</h2><div class="grid three-col">' +
      [
        ["practice", "practice", "s1"],
        ["exam", "exam", "s2"],
        ["comprehensive", "comprehensive", "s3"],
      ]
        .map(function (x) {
          return (
            '<article class="card"><div class="card-icon">' +
            (x[0] === "exam" ? "◷" : "✓") +
            "</div><h3>" +
            AEA_T(x[1]) +
            "</h3><p>" +
            AEA_T("questionsFromSlides") +
            "</p>" +
            (x[0] === "comprehensive"
              ? '<p class="small">' + AEA_T("bothLectures") + "</p>"
              : '<div class="field"><label for="quiz-set-' +
                x[0] +
                '">' +
                AEA_T("learning") +
                '</label><select id="quiz-set-' +
                x[0] +
                '"><option value="all">' +
                AEA_T("comprehensive") +
                '</option><option value="1">' +
                AEA_T("lecture1Quiz") +
                '</option><option value="2">' +
                AEA_T("lecture2Quiz") +
                "</option></select></div>") +
            '<button class="button" data-action="start-quiz" data-mode="' +
            x[0] +
            '">' +
            AEA_T("begin") +
            "</button></article>"
          );
        })
        .join("") +
      "</div></div></section></main>"
    );
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function activeQuiz() {
    var q = AEA_STATE.quiz;
    if (!q) return quizzes();
    if (q.done) return quizResults(q);
    var item = q.items[q.index],
      selected = q.answers[q.index],
      progress = ((q.index + 1) / q.items.length) * 100;
    return (
      '<main id="main-content">' +
      pageHero(
        AEA_T("quizTitle"),
        AEA_T("questionsFromSlides"),
        "" + AEA_T("knowledgeChecks") + "",
      ) +
      '<section class="section-tight"><div class="container"><div class="card"><div class="row between"><strong>' +
      AEA_T("question") +
      " " +
      (q.index + 1) +
      " " +
      AEA_T("of") +
      " " +
      q.items.length +
      "</strong>" +
      (q.mode === "exam"
        ? '<span class="timer">' +
          AEA_T("timeLeft") +
          ': <span id="quiz-clock">' +
          q.left +
          "</span>s</span>"
        : "") +
      '</div><div class="progress-track"><span style="width:' +
      progress +
      '%"></span></div><div class="pill-row" aria-label="' +
      AEA_T("question") +
      ' navigation">' +
      q.items
        .map(function (_, i) {
          return (
            '<button class="pill" data-action="quiz-jump" data-index="' +
            i +
            '" aria-pressed="' +
            (i === q.index) +
            '">' +
            (i + 1) +
            (q.answers[i] !== undefined ? " ✓" : "") +
            "</button>"
          );
        })
        .join("") +
      '</div><div class="quiz-question">' +
      AEA_LANG_TEXT(item.question) +
      "</div><div>" +
      item.options
        .map(function (opt, i) {
          var cls =
            selected !== undefined && i === item.answer
              ? " correct"
              : selected === i && i !== item.answer
                ? " incorrect"
                : selected === i
                  ? " selected"
                  : "";
          return (
            '<button class="answer-option' +
            cls +
            '" data-action="quiz-answer" data-index="' +
            i +
            '" ' +
            (q.mode !== "exam" && selected !== undefined ? "disabled" : "") +
            '><span class="badge">' +
            String.fromCharCode(65 + i) +
            "</span><span>" +
            AEA_LANG_TEXT(opt) +
            "</span></button>"
          );
        })
        .join("") +
      "</div>" +
      (q.mode !== "exam" && selected !== undefined
        ? '<div class="feedback ' +
          (selected === item.answer ? "success" : "error") +
          '"><strong>' +
          (selected === item.answer ? AEA_T("correct") : AEA_T("incorrect")) +
          "</strong><p><strong>" +
          AEA_T("correctAnswer") +
          ":</strong> " +
          AEA_LANG_TEXT(item.options[item.answer]) +
          "</p><p>" +
          AEA_LANG_TEXT(item.explanation) +
          "</p></div>"
        : "") +
      (q.mode === "exam" && selected !== undefined
        ? '<div class="small muted">' +
          AEA_T("clear") +
          ': <button class="button small-button secondary" data-action="quiz-clear">×</button></div>'
        : "") +
      '<div class="row between" style="margin-top:22px"><button class="button secondary" data-action="quiz-prev" ' +
      (q.index === 0 ? "disabled" : "") +
      ">" +
      AEA_T("previous") +
      "</button>" +
      (q.mode !== "exam"
        ? '<button class="button" data-action="quiz-next" ' +
          (selected === undefined ? "disabled" : "") +
          ">" +
          (q.index === q.items.length - 1
            ? AEA_T("finish")
            : AEA_T("continue")) +
          "</button>"
        : '<button class="button" data-action="quiz-finish">' +
          AEA_T("finish") +
          "</button>") +
      "</div></div></div></section></main>"
    );
  }
  function quizResults(q) {
    var correct = 0;
    q.items.forEach(function (item, i) {
      if (q.answers[i] === item.answer) correct++;
    });
    var pct = Math.round((correct / q.items.length) * 100);
    var reviewItems = q.items
      .map(function (item, index) {
        return {
          item: item,
          index: index,
          ok: q.answers[index] === item.answer,
        };
      })
      .filter(function (entry) {
        return !q.reviewOnly || !entry.ok;
      });
    return (
      '<main id="main-content">' +
      pageHero(
        AEA_T("quizComplete"),
        AEA_T("questionsFromSlides"),
        AEA_T("knowledgeChecks"),
      ) +
      '<section class="section-tight"><div class="container"><div class="card"><div class="metric-grid"><div class="metric-card">' +
      AEA_T("score") +
      "<strong>" +
      correct +
      " / " +
      q.items.length +
      '</strong></div><div class="metric-card">' +
      AEA_T("percent") +
      "<strong>" +
      pct +
      '%</strong></div><div class="metric-card">' +
      AEA_T("correct") +
      " / " +
      AEA_T("incorrect") +
      "<strong>" +
      correct +
      " / " +
      (q.items.length - correct) +
      '</strong></div></div><h2 style="margin-top:28px">' +
      AEA_T("answerReview") +
      ' <button class="button small-button secondary" data-action="review-mistakes" ' +
      (correct === q.items.length ? "disabled" : "") +
      ">" +
      AEA_T(q.reviewOnly ? "reviewAll" : "reviewMistakes") +
      "</button>" +
      '</h2><div class="stack">' +
      (reviewItems.length
        ? reviewItems
            .map(function (entry) {
              var item = entry.item,
                i = entry.index,
                ok = entry.ok;
              return (
                '<article class="feedback ' +
                (ok ? "success" : "error") +
                '"><strong>' +
                AEA_T("question") +
                " " +
                (i + 1) +
                " · " +
                (ok ? AEA_T("correct") : AEA_T("incorrect")) +
                "</strong><p>" +
                AEA_LANG_TEXT(item.question) +
                "</p><p><strong>" +
                AEA_T("correctAnswer") +
                ":</strong> " +
                AEA_LANG_TEXT(item.options[item.answer]) +
                "</p><p>" +
                AEA_LANG_TEXT(item.explanation) +
                "</p></article>"
              );
            })
            .join("")
        : '<p class="empty-state">' + AEA_T("noMistakes") + "</p>") +
      '</div><div class="row" style="margin-top:22px"><button class="button" data-action="retry-quiz">' +
      AEA_T("retry") +
      '</button><button class="button secondary" data-action="new-quiz">' +
      AEA_T("newQuiz") +
      '</button><a class="button secondary" data-route href="' +
      AEA_PATH("dashboard") +
      '">' +
      AEA_T("dashboard") +
      "</a></div></div></div></section></main>"
    );
  }
  function glossary() {
    var q = document.querySelector("#glossary-search")?.value || "",
      terms = window.AEA_GLOSSARY.filter(function (x) {
        return (x.term + " " + x.definition + " " + x.ar + " " + x.eg)
          .toLowerCase()
          .includes(q.toLowerCase());
      });
    return (
      '<main id="main-content">' +
      pageHero(
        AEA_T("glossaryTitle"),
        AEA_T("glossaryDesc"),
        "" + AEA_T("learningResources") + "",
      ) +
      '<section class="section-tight"><div class="container"><div class="field"><label for="glossary-search">' +
      AEA_T("search") +
      '</label><input class="search-input" type="search" id="glossary-search" value="' +
      AEA_ESCAPE(q) +
      '" placeholder="' +
      AEA_T("search") +
      '"></div><div class="grid two-col">' +
      (terms.length
        ? terms
            .map(function (t) {
              return (
                '<article class="card term-card"><dl><dt>' +
                AEA_ESCAPE(t.term) +
                "</dt><dd>" +
                AEA_ESCAPE(t.definition) +
                '</dd><dd class="arabic" lang="ar">' +
                (AEA_STATE.lang === "eg"
                  ? AEA_ESCAPE(t.eg)
                  : AEA_ESCAPE(t.ar)) +
                "</dd></dl></article>"
              );
            })
            .join("")
        : '<div class="empty-state"><div class="empty-icon">⌕</div><h3>' +
          AEA_T("noResults") +
          "</h3></div>") +
      "</div></div></section></main>"
    );
  }
  function dashboard() {
    var st = AEA_STATE,
      avg = st.quizAttempts.length
        ? Math.round(
            st.quizAttempts.reduce(function (a, b) {
              return a + b.score;
            }, 0) / st.quizAttempts.length,
          )
        : 0,
      has =
        st.completedLectures.length ||
        st.quizAttempts.length ||
        st.completedActivities.length,
      weakestTopic = Object.keys(st.topicMisses).sort(function (a, b) {
        return st.topicMisses[b] - st.topicMisses[a];
      })[0],
      topicLabels = {
        fairness: "reviewTopicFairness",
        transparency: "reviewTopicTransparency",
        accountability: "reviewTopicAccountability",
        data: "reviewTopicData",
        context: "reviewTopicContext",
      },
      topicRoutes = {
        fairness: "fairness-checker",
        transparency: "xai-explorer",
        accountability: "ethical-scenarios",
        data: "bias-simulator",
        context: "ethical-scenarios",
      },
      recommendedRoute = weakestTopic
        ? topicRoutes[weakestTopic] || "ai-lab"
        : st.completedLectures.includes("lecture-01") ||
            st.completedActivities.includes("ethical-scenarios") ||
            st.completedActivities.includes("xai-explorer")
          ? "lecture-02"
          : "lecture-01",
      recommendationCopy = weakestTopic
        ? AEA_T(topicLabels[weakestTopic] || "recommendLecture01") +
          " · " +
          AEA_T("recommendedLab")
        : AEA_T(
            recommendedRoute === "lecture-02"
              ? "recommendLecture02"
              : "recommendLecture01",
          ),
      recommendationLink = weakestTopic ? "openLab" : "openAcademy",
      recommendationHref = weakestTopic
        ? AEA_PATH(recommendedRoute)
        : AEA_PATH("academy");
    return (
      '<main id="main-content">' +
      pageHero(
        AEA_T("dashboardTitle"),
        AEA_T("dashboardDesc"),
        "" + AEA_T("yourLearning") + "",
      ) +
      '<section class="section-tight"><div class="container">' +
      (has
        ? '<div class="grid three-col"><div class="card"><span class="muted">' +
          AEA_T("lecturesDone") +
          '</span><div class="stat-value">' +
          st.completedLectures.length +
          ' / 2</div></div><div class="card"><span class="muted">' +
          AEA_T("attempts") +
          '</span><div class="stat-value">' +
          st.quizAttempts.length +
          '</div></div><div class="card"><span class="muted">' +
          AEA_T("average") +
          '</span><div class="stat-value">' +
          avg +
          '%</div></div><div class="card"><span class="muted">' +
          AEA_T("activities") +
          '</span><div class="stat-value">' +
          st.completedActivities.length +
          '</div></div></div><div class="grid two-col" style="margin-top:18px"><section class="card"><h2>' +
          AEA_T("recent") +
          "</h2>" +
          (st.activity.length
            ? "<ul>" +
              st.activity
                .map(function (a) {
                  return (
                    "<li>" +
                    AEA_ESCAPE(a.label) +
                    " · " +
                    a.time.toLocaleTimeString() +
                    "</li>"
                  );
                })
                .join("") +
              "</ul>"
            : "<p>" + AEA_T("emptyDesc") + "</p>") +
          '</section><section class="card"><h2>' +
          AEA_T("progress") +
          "</h2>" +
          bars([
            [AEA_T("academy"), st.completedLectures.length * 50],
            [AEA_T("quizzes"), st.quizAttempts.length ? avg : 0],
            [
              AEA_T("activities"),
              Math.min(100, st.completedActivities.length * 20),
            ],
          ]) +
          "<h3>" +
          AEA_T("recommended") +
          "</h3><p>" +
          recommendationCopy +
          '</p><a data-route href="' +
          recommendationHref +
          '">' +
          AEA_T(recommendationLink) +
          '</a><p class="small muted">' +
          AEA_T("progressPrivacy") +
          "</p></section></div>"
        : '<div class="card empty-state"><div class="empty-icon">◷</div><h2>' +
          AEA_T("emptyTitle") +
          "</h2><p>" +
          AEA_T("emptyDesc") +
          '</p><div class="row" style="justify-content:center"><a class="button" data-route href="' +
          AEA_PATH("quizzes") +
          '">' +
          AEA_T("takeQuiz") +
          '</a><a class="button secondary" data-route href="' +
          AEA_PATH("academy") +
          '">' +
          AEA_T("openAcademy") +
          "</a></div></div>") +
      "</div></section></main>"
    );
  }
  function about() {
    return (
      '<main id="main-content">' +
      pageHero(AEA_T("aboutTitle"), AEA_T("aboutDesc"), AEA_T("about")) +
      '<section class="section-tight"><div class="container grid two-col"><article class="card"><h2>' +
      AEA_T("platform") +
      "</h2><p>" +
      AEA_T("footerDesc") +
      '</p></article><article class="card"><h2>' +
      AEA_T("responsible") +
      "</h2><ul><li>" +
      AEA_T("aboutPoint1") +
      "</li><li>" +
      AEA_T("aboutPoint2") +
      "</li><li>" +
      AEA_T("aboutPoint3") +
      '</li></ul><a class="button secondary" data-route href="' +
      AEA_PATH("glossary") +
      '">' +
      AEA_T("viewGlossary") +
      '</a></article></div></section><section class="section-tight"><div class="container"><p class="creator-credit small muted center">' +
      AEA_T("madeBy") +
      ' <strong>Diaa Eldean Bahaa</strong></p></div></section></main>'
    );
  }
  function notFound() {
    return (
      '<main id="main-content">' +
      pageHero(AEA_T("notFound"), AEA_T("notFoundDesc"), "404") +
      '<section class="section-tight"><div class="container"><a class="button" data-route href="' +
      AEA_PATH("home") +
      '">' +
      AEA_T("backHome") +
      "</a></div></section></main>"
    );
  }
  function body() {
    if (page === "home") return home();
    if (page === "academy") return academy();
    if (page === "lecture-01" || page === "lecture-02") return lecture(page);
    if (page === "ai-lab") return labHome();
    if (page === "bias-simulator") return bias();
    if (page === "fairness-checker") return fairness();
    if (page === "xai-explorer") return xai();
    if (page === "ethical-scenarios") return scenarios();
    if (page === "quizzes") return AEA_STATE.quiz ? activeQuiz() : quizzes();
    if (page === "dashboard") return dashboard();
    if (page === "about") return about();
    if (page === "glossary") return glossary();
    return notFound();
  }
  window.AEA_RENDER = function () {
    if (quizTimer) {
      clearInterval(quizTimer);
      quizTimer = null;
    }
    captureFormValues();
    document.documentElement.lang =
      AEA_STATE.lang === "eg" ? "ar-EG" : AEA_STATE.lang === "ar" ? "ar" : "en";
    document.documentElement.dir = AEA_STATE.lang === "en" ? "ltr" : "rtl";
    document.documentElement.dataset.theme = AEA_STATE.theme;
    document.title =
      AEA_T(
        page === "home"
          ? "brand"
          : page === "academy"
            ? "academyTitle"
            : page === "ai-lab"
              ? "labTitle"
              : page === "quizzes"
                ? "quizTitle"
                : page === "dashboard"
                  ? "dashboardTitle"
                  : page === "about"
                    ? "aboutTitle"
                    : page === "glossary"
                      ? "glossaryTitle"
                      : "brand",
      ) +
      " | " +
      AEA_T("brand");
    document.getElementById("app").innerHTML = header() + body() + footer();
    var skip = document.querySelector(".skip-link");
    if (skip) skip.textContent = AEA_T("skip");
    bind();
    refreshPdfStatus();
    if (
      page === "quizzes" &&
      AEA_STATE.quiz &&
      !AEA_STATE.quiz.done &&
      AEA_STATE.quiz.mode === "exam"
    )
      startClock();
    if (page === "bias-simulator") bindBiasControls();
    if (page === "fairness-checker") bindFairnessForm();
    if (page === "xai-explorer") bindXaiControls();
  };
  function captureFormValues() {
    var values = AEA_STATE.formValues || {};
    document
      .querySelectorAll("#app input[id], #app select[id], #app textarea[id]")
      .forEach(function (control) {
        if (control.type === "checkbox" || control.type === "radio") {
          values[control.id] = control.checked;
        } else {
          values[control.id] = control.value;
        }
      });
    AEA_STATE.formValues = values;
  }
  function refreshPdfStatus() {
    if (typeof fetch !== "function" || location.protocol === "file:") return;
    document.querySelectorAll("[data-pdf-view]").forEach(function (view) {
      fetch(view.href, { method: "HEAD" })
        .then(function (response) {
          if (response.ok) return;
          var card = view.closest(".card"),
            status = card && card.querySelector("[data-pdf-status]"),
            links =
              card &&
              card.querySelectorAll("[data-pdf-view], [data-pdf-download]"),
            note = card && card.querySelector("[data-pdf-note]");
          if (status) {
            status.classList.remove("available");
            status.textContent =
              AEA_T("status") + ": " + AEA_T("pdfUnavailable");
          }
          if (links)
            links.forEach(function (link) {
              link.removeAttribute("href");
              link.setAttribute("aria-disabled", "true");
              link.tabIndex = -1;
            });
          if (note) note.hidden = false;
        })
        .catch(function () {});
    });
  }
  function bindXaiControls() {
    ["xai-att", "xai-practice", "xai-support"].forEach(function (id) {
      var control = document.getElementById(id);
      if (control) {
        control.addEventListener("input", updateXaiResults);
        control.addEventListener("change", updateXaiResults);
      }
    });
  }
  function updateXaiResults() {
    var attendance = Number(document.getElementById("xai-att").value),
      practice = Number(document.getElementById("xai-practice").value),
      support = Number(document.getElementById("xai-support").value),
      prediction = window.AEA_SIMULATIONS.explainableScore(
        attendance,
        practice,
        support,
      );
    if (!prediction.valid) return;
    document.getElementById("att-out").value = attendance;
    document.getElementById("practice-out").value = practice;
    document.getElementById("xai-score").textContent =
      prediction.score + " / 100";
    document.getElementById("xai-score-bar").style.width =
      prediction.score + "%";
    document.getElementById("xai-factor-bars").innerHTML = bars([
      [AEA_T("attendance"), prediction.contributions.attendance],
      [AEA_T("practice"), prediction.contributions.practice],
      [AEA_T("support"), prediction.contributions.support],
    ]);
    recordActivity("xai-explorer", AEA_T("xai"));
  }
  function recordActivity(id, label) {
    if (!AEA_STATE.completedActivities.includes(id)) {
      AEA_STATE.completedActivities.push(id);
      AEA_RECORD(label);
    }
  }
  function updateBiasResults(shouldRecord) {
    var aInput = document.getElementById("bias-a"),
      bInput = document.getElementById("bias-b"),
      qualityInput = document.getElementById("bias-quality"),
      target = document.getElementById("bias-results");
    if (!aInput || !bInput || !qualityInput || !target) return;
    var a = Number(aInput.value),
      b = Number(bInput.value),
      quality = Number(qualityInput.value),
      calculation = window.AEA_SIMULATIONS.bias(a, b, quality);
    document.getElementById("bias-quality-out").value = quality + "%";
    if (!calculation.valid) {
      target.innerHTML =
        '<p class="feedback error">' + AEA_T("invalidCounts") + "</p>";
      return;
    }
    var gap = Math.round(calculation.representationGap),
      rateA = calculation.rateA,
      rateB = calculation.rateB;
    target.innerHTML =
      "<h3>" +
      AEA_T("rateGroupCompare") +
      "</h3>" +
      bars([
        [AEA_T("groupA") + " · " + AEA_NUM(a), rateA],
        [AEA_T("groupB") + " · " + AEA_NUM(b), rateB],
      ]) +
      "<h3>" +
      AEA_T("representation") +
      " · " +
      AEA_NUM(gap) +
      " " +
      AEA_T("percentagePoints") +
      "</h3>" +
      bars([
        [AEA_T("groupA"), calculation.shareA * 100],
        [AEA_T("groupB"), calculation.shareB * 100],
      ]) +
      "<p><strong>" +
      AEA_T("observed") +
      ":</strong> " +
      AEA_T(gap === 0 ? "balancedSamples" : "changingSamples") +
      "</p>" +
      "<p>" +
      AEA_T("qualityEffect") +
      '</p><p class="small">' +
      AEA_T("biasRule") +
      "</p>";
    if (shouldRecord) recordActivity("bias-simulator", AEA_T("bias"));
  }
  function bindBiasControls() {
    ["bias-a", "bias-b", "bias-quality"].forEach(function (id) {
      var input = document.getElementById(id);
      if (input)
        input.addEventListener("input", function () {
          updateBiasResults(true);
        });
    });
    updateBiasResults(false);
  }
  function updateFairnessResults(shouldRecord) {
    var result = document.getElementById("fairness-result");
    if (!result) return;
    var groups = ["a", "b"].map(function (group) {
      var counts = {};
      ["tp", "fn", "fp", "tn"].forEach(function (key) {
        var input = document.getElementById("fairness-" + group + "-" + key);
        counts[key] = input && input.value !== "" ? Number(input.value) : NaN;
      });
      return counts;
    });
    var calculation = window.AEA_SIMULATIONS.fairness(groups);
    if (!calculation.valid) {
      result.innerHTML =
        '<p class="feedback error" role="alert">' +
        AEA_T("invalidCounts") +
        "</p>";
      return;
    }
    var metricCards = [
      ["demographicParity", "dp", "dpMeaning"],
      ["equalOpportunity", "eo", "eoMeaning"],
      ["falsePositiveRate", "fpr", "fprMeaning"],
    ]
      .map(function (metric) {
        var a = calculation.rates[0][metric[0]] * 100,
          b = calculation.rates[1][metric[0]] * 100;
        return (
          '<article class="metric-card"><span>' +
          AEA_T(metric[1]) +
          "</span><strong>" +
          AEA_T("groupA") +
          " " +
          AEA_NUM(a) +
          "% · " +
          AEA_T("groupB") +
          " " +
          AEA_NUM(b) +
          '%</strong><span class="small muted">' +
          AEA_T("gap") +
          ": " +
          AEA_NUM(calculation.gaps[metric[0]] * 100) +
          " " +
          AEA_T("percentagePoints") +
          '</span><p class="small">' +
          AEA_T(metric[2]) +
          "</p></article>"
        );
      })
      .join("");
    result.innerHTML =
      "<h3>" +
      AEA_T("groupRates") +
      '</h3><div class="metric-grid">' +
      metricCards +
      '</div><p class="small">' +
      AEA_T("metricFormulas") +
      "</p>";
    if (shouldRecord) recordActivity("fairness-checker", AEA_T("fairness"));
  }
  function bindFairnessForm() {
    var form = document.getElementById("fairness-form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      updateFairnessResults(true);
    });
    updateFairnessResults(false);
  }
  function startClock() {
    quizTimer = setInterval(function () {
      var q = AEA_STATE.quiz;
      if (!q || q.done || q.mode !== "exam") return;
      q.left--;
      var el = document.getElementById("quiz-clock");
      if (el) el.textContent = q.left;
      if (q.left <= 0) {
        finishQuiz();
      }
    }, 1000);
  }
  function beginQuiz(mode, set) {
    if (mode === "comprehensive") set = "all";
    var pool = window.AEA_QUESTIONS.filter(function (q) {
      return set === "all" || q.lecture === Number(set);
    });
    pool = shuffle(pool.slice());
    AEA_STATE.quiz = {
      mode: mode,
      items: pool,
      answers: [],
      index: 0,
      left: mode === "exam" ? Math.max(90, pool.length * 30) : 0,
      done: false,
      reviewOnly: false,
    };
    if (mode === "exam") AEA_STATE.quiz.answers = new Array(pool.length);
    AEA_RECORD(AEA_T("quizTitle"));
    AEA_NAVIGATE(AEA_PATH("quizzes"));
  }
  function finishQuiz() {
    var q = AEA_STATE.quiz;
    if (!q || q.done) return;
    q.done = true;
    if (quizTimer) {
      clearInterval(quizTimer);
      quizTimer = null;
    }
    var n = q.items.reduce(function (sum, item, i) {
      return sum + (q.answers[i] === item.answer ? 1 : 0);
    }, 0);
    var score = Math.round((n / q.items.length) * 100),
      missedTopics = [];
    q.items.forEach(function (item, i) {
      if (q.answers[i] !== item.answer) {
        if (!missedTopics.includes(item.topic)) missedTopics.push(item.topic);
        AEA_STATE.topicMisses[item.topic] =
          (AEA_STATE.topicMisses[item.topic] || 0) + 1;
      }
    });
    AEA_STATE.quizAttempts.push({
      score: score,
      correct: n,
      total: q.items.length,
      mode: q.mode,
      missedTopics: missedTopics,
    });
    recordActivity("quizzes", AEA_T("quizAttempt"));
    AEA_RECORD(AEA_T("activityQuizScore") + score + "%");
    AEA_RENDER();
  }
  function bind() {
    var picker = document.getElementById("lang-picker");
    if (picker)
      picker.addEventListener("change", function () {
        AEA_SET_LANG(this.value);
      });
    document.querySelectorAll('[data-action="theme"]').forEach(function (b) {
      b.addEventListener("click", function () {
        AEA_SET_THEME(AEA_STATE.theme === "dark" ? "light" : "dark");
        AEA_RENDER();
      });
    });
    document.querySelectorAll('[data-action="menu"]').forEach(function (b) {
      b.addEventListener("click", function () {
        var n = document.getElementById("primary-nav"),
          open = n.classList.toggle("open");
        b.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    document
      .querySelectorAll('[data-action="start-quiz"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          var select = document.getElementById("quiz-set-" + b.dataset.mode);
          beginQuiz(b.dataset.mode, select ? select.value : "all");
        });
      });
    document
      .querySelectorAll('[data-action="quiz-answer"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          var q = AEA_STATE.quiz;
          if (!q || q.answers[q.index] !== undefined) return;
          q.answers[q.index] = Number(b.dataset.index);
          AEA_RENDER();
        });
      });
    document
      .querySelectorAll('[data-action="quiz-next"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          var q = AEA_STATE.quiz;
          if (q.index < q.items.length - 1) {
            q.index++;
            AEA_RENDER();
          } else finishQuiz();
        });
      });
    document
      .querySelectorAll('[data-action="quiz-prev"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          var q = AEA_STATE.quiz;
          if (q.index > 0) {
            q.index--;
            AEA_RENDER();
          }
        });
      });
    document
      .querySelectorAll('[data-action="quiz-jump"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          AEA_STATE.quiz.index = Number(b.dataset.index);
          AEA_RENDER();
        });
      });
    document
      .querySelectorAll('[data-action="quiz-clear"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          AEA_STATE.quiz.answers[AEA_STATE.quiz.index] = undefined;
          AEA_RENDER();
        });
      });
    document
      .querySelectorAll('[data-action="quiz-finish"]')
      .forEach(function (b) {
        b.addEventListener("click", finishQuiz);
      });
    document
      .querySelectorAll('[data-action="retry-quiz"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          var q = AEA_STATE.quiz;
          beginQuiz(
            q.mode,
            q.items.length === window.AEA_QUESTIONS.length
              ? "all"
              : String(q.items[0].lecture),
          );
        });
      });
    document.querySelectorAll('[data-action="new-quiz"]').forEach(function (b) {
      b.addEventListener("click", function () {
        AEA_STATE.quiz = null;
        AEA_NAVIGATE(AEA_PATH("quizzes"));
      });
    });
    document
      .querySelectorAll('[data-action="review-mistakes"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          AEA_STATE.quiz.reviewOnly = !AEA_STATE.quiz.reviewOnly;
          AEA_RENDER();
        });
      });
    document
      .querySelectorAll('[data-action="reset-bias"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          document.getElementById("bias-a").value = 120;
          document.getElementById("bias-b").value = 120;
          document.getElementById("bias-quality").value = 80;
          updateBiasResults(false);
        });
      });
    var scenarioPicker = document.getElementById("scenario-select");
    if (scenarioPicker)
      scenarioPicker.addEventListener("change", function () {
        AEA_STATE.scenarioId = this.value;
        AEA_STATE.scenarioChoice = null;
        AEA_RENDER();
      });
    document.querySelectorAll("[data-scenario-choice]").forEach(function (b) {
      b.addEventListener("click", function () {
        AEA_STATE.scenarioChoice = b.dataset.scenarioChoice;
        recordActivity("ethical-scenarios", AEA_T("scenarios"));
        AEA_RENDER();
      });
    });
    document
      .querySelectorAll('[data-action="complete-lecture"]')
      .forEach(function (b) {
        b.addEventListener("click", function () {
          if (!AEA_STATE.completedLectures.includes(b.dataset.id)) {
            AEA_STATE.completedLectures.push(b.dataset.id);
            AEA_RECORD(AEA_T("lecturePrefix") + " " + b.dataset.id.slice(-2));
          }
          AEA_RENDER();
        });
      });
    var search = document.getElementById("glossary-search");
    if (search)
      search.addEventListener("input", function () {
        var pos = this.selectionStart;
        AEA_RENDER();
        var next = document.getElementById("glossary-search");
        next.focus();
        next.setSelectionRange(pos, pos);
      });
  }
  window.AEA_SET_PAGE_FROM_PATH();
  AEA_RENDER();
})();
