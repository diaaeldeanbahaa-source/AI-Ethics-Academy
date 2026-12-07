(function () {
  window.AEA_SET_LANG = function (lang) {
    if (!["en", "ar", "eg"].includes(lang)) lang = "en";
    window.AEA_STATE.lang = lang;
    document.documentElement.lang =
      lang === "eg" ? "ar-EG" : lang === "ar" ? "ar" : "en";
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    if (window.AEA_RENDER) window.AEA_RENDER();
  };
})();
