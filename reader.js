(function () {
  var header = document.querySelector("header.reader");
  var toc = document.querySelector("nav.toc");
  var root = document.documentElement;
  var narrow = window.matchMedia("(max-width: 960px)");

  function sync() {
    var bar = header ? header.offsetHeight : 0;
    root.style.setProperty("--reader-bar", bar + "px");
    var tocHeight = 0;
    if (narrow.matches && toc && !toc.classList.contains("is-collapsed")) {
      tocHeight = toc.offsetHeight;
    }
    root.style.setProperty("--scroll-pad", bar + tocHeight + 16 + "px");
  }

  function bind(el, button, key, closedLabel, openLabel) {
    if (!el || !button) return;
    function apply(collapsed) {
      el.classList.toggle("is-collapsed", collapsed);
      button.setAttribute("aria-expanded", collapsed ? "false" : "true");
      button.textContent = collapsed ? closedLabel : openLabel;
      try { localStorage.setItem(key, collapsed ? "1" : "0"); } catch (e) {}
      sync();
    }
    var collapsed = false;
    try { collapsed = localStorage.getItem(key) === "1"; } catch (e) {}
    apply(collapsed);
    button.addEventListener("click", function () {
      apply(!el.classList.contains("is-collapsed"));
    });
  }

  bind(header, header && header.querySelector(".bar-toggle"), "reader-bar-collapsed", "展开导航", "收起");
  bind(toc, toc && toc.querySelector(".toc-toggle"), "reader-toc-collapsed", "打开", "收起");
  window.addEventListener("resize", sync);
  if (window.ResizeObserver && header) new ResizeObserver(sync).observe(header);
  if (window.ResizeObserver && toc) new ResizeObserver(sync).observe(toc);
  narrow.addEventListener("change", sync);
  sync();
})();
