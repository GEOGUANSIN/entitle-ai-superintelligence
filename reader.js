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

  var plates = document.querySelectorAll("figure.plate img");
  if (plates.length) {
    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.innerHTML = '<button type="button" class="lightbox-close">关闭</button><img alt=""><p></p>';
    document.body.appendChild(lightbox);
    var large = lightbox.querySelector("img");
    var caption = lightbox.querySelector("p");
    function openPlate(source) {
      var figure = source.closest("figure");
      var label = figure && figure.querySelector("figcaption");
      large.src = source.currentSrc || source.src;
      large.alt = source.alt || "";
      caption.textContent = label ? label.textContent.replace(/\s+/g, " ").trim() : "";
      lightbox.hidden = false;
      lightbox.scrollTop = 0;
      document.body.classList.add("lightbox-open");
    }
    function closePlate() {
      lightbox.hidden = true;
      large.removeAttribute("src");
      document.body.classList.remove("lightbox-open");
    }
    plates.forEach(function (source) {
      var figure = source.closest("figure");
      if (figure && !(source.complete && source.naturalWidth)) {
        figure.classList.add("is-loading");
        var buffer = document.createElement("p");
        buffer.className = "figure-buffer";
        buffer.textContent = "插图加载中";
        source.after(buffer);
        source.addEventListener("load", function () {
          figure.classList.remove("is-loading");
          buffer.remove();
        });
        source.addEventListener("error", function () {
          figure.classList.add("is-error");
          buffer.textContent = "插图未能载入";
        });
      }
      source.tabIndex = 0;
      source.setAttribute("role", "button");
      source.title = "点击放大";
      source.addEventListener("click", function () { openPlate(source); });
      source.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openPlate(source);
        }
      });
    });
    lightbox.querySelector(".lightbox-close").addEventListener("click", closePlate);
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closePlate();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !lightbox.hidden) closePlate();
    });
  }
  window.addEventListener("resize", sync);
  if (window.ResizeObserver && header) new ResizeObserver(sync).observe(header);
  if (window.ResizeObserver && toc) new ResizeObserver(sync).observe(toc);
  narrow.addEventListener("change", sync);
  sync();
})();
