(function () {
  window.AEA_STATE = {
    theme: "dark",
    lang: "en",
    quizAttempts: [],
    completedLectures: [],
    completedActivities: [],
    topicMisses: {},
    activity: [],
    quiz: null,
    scenarioId: "hospital",
    scenarioChoice: null,
  };
  window.AEA_T = function (key) {
    var pack =
      window.AEA_TRANSLATIONS[window.AEA_STATE.lang] ||
      window.AEA_TRANSLATIONS.en;
    return pack[key] || window.AEA_TRANSLATIONS.en[key] || key;
  };
  window.AEA_LANG_TEXT = function (obj) {
    return obj[window.AEA_STATE.lang] || obj.en || "";
  };
  window.AEA_ESCAPE = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  };
  window.AEA_PATH = function (page) {
    return (
      (window.AEA_BASE || "") +
      (page === "home" ? "index.html" : "pages/" + page + ".html")
    );
  };
  window.AEA_ASSET = function (path) {
    return (window.AEA_BASE || "") + String(path).replace(/^\/+/, "");
  };
  window.AEA_RECORD = function (label) {
    window.AEA_STATE.activity.unshift({
      label: label,
      time: new Date(),
    });
    window.AEA_STATE.activity = window.AEA_STATE.activity.slice(0, 8);
  };
  window.AEA_NUM = function (n) {
    return new Intl.NumberFormat(
      window.AEA_STATE.lang === "en" ? "en-US" : "ar",
      {
        maximumFractionDigits: 1,
      },
    ).format(n);
  };
})();
