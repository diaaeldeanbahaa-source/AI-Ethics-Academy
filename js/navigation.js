(function () {
  window.AEA_NAVIGATE = function (url, replace) {
    var u = new URL(url, location.href);
    if (u.origin !== location.origin) return false;
    history[replace ? "replaceState" : "pushState"](
      {},
      "",
      u.pathname + u.search + u.hash,
    );
    window.AEA_SET_PAGE_FROM_PATH();
    window.AEA_RENDER();
    window.scrollTo(0, 0);
    return true;
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-route]");
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      AEA_NAVIGATE(a.href);
    }
  });
  window.addEventListener("popstate", function () {
    AEA_SET_PAGE_FROM_PATH();
    AEA_RENDER();
  });
})();
