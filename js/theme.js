(function () {
  window.AEA_SET_THEME = function (theme) {
    window.AEA_STATE.theme = theme;
    document.documentElement.dataset.theme = theme;
    var b = document.querySelector('[data-action="theme"]');
    if (b) {
      b.setAttribute("aria-label", AEA_T("theme"));
      b.title = AEA_T("theme");
      b.textContent = theme === "dark" ? "☼" : "☾";
    }
  };
})();
