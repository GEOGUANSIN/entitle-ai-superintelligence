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
  var cites = document.querySelectorAll("button.cite");
  if (cites.length) {
    var wiki = document.createElement("aside");
    wiki.className = "wiki";
    wiki.hidden = true;
    wiki.setAttribute("aria-label", "文献卡片");
    wiki.innerHTML = '<div class="wiki-bar"><p class="wiki-kicker">文献卡片</p><button type="button" class="wiki-close">关闭</button></div><div class="wiki-switch" hidden></div><div class="wiki-body"></div>';
    document.body.appendChild(wiki);
    var wikiBody = wiki.querySelector(".wiki-body");
    var switcher = wiki.querySelector(".wiki-switch");
    var library = null;
    function loadCards() {
      if (library) return Promise.resolve(library);
      return fetch(new URL("../cards.json", document.baseURI).href).then(function (res) {
        if (!res.ok) throw new Error("cards");
        return res.json();
      }).then(function (data) {
        library = data;
        return data;
      });
    }
    function showCard(card) {
      wikiBody.replaceChildren();
      var heading = document.createElement("h2");
      heading.textContent = card.title;
      wikiBody.appendChild(heading);
      card.sections.forEach(function (section) {
        var label = document.createElement("h3");
        label.textContent = section.heading;
        var block = document.createElement("div");
        block.innerHTML = section.html;
        wikiBody.appendChild(label);
        wikiBody.appendChild(block);
      });
      wikiBody.scrollTop = 0;
    }
    function openWiki(ids) {
      wiki.hidden = false;
      wikiBody.innerHTML = '<p class="wiki-wait">卡片载入中</p>';
      switcher.hidden = true;
      switcher.replaceChildren();
      loadCards().then(function (data) {
        var found = ids.map(function (id) { return data[id]; }).filter(Boolean);
        if (!found.length) {
          wikiBody.innerHTML = "<p>这张卡片没有载入。</p>";
          return;
        }
        if (found.length > 1) {
          switcher.hidden = false;
          found.forEach(function (card, index) {
            var choice = document.createElement("button");
            choice.type = "button";
            choice.textContent = card.title;
            if (index === 0) choice.className = "is-current";
            choice.addEventListener("click", function () {
              switcher.querySelectorAll("button").forEach(function (item) { item.className = ""; });
              choice.className = "is-current";
              showCard(card);
            });
            switcher.appendChild(choice);
          });
        }
        showCard(found[0]);
      }).catch(function () {
        wikiBody.innerHTML = "<p>卡片未能载入。</p>";
      });
    }
    function closeWiki() { wiki.hidden = true; }
    cites.forEach(function (cite) {
      cite.addEventListener("click", function () {
        openWiki(cite.getAttribute("data-cards").split(/\s+/));
      });
    });
    wiki.querySelector(".wiki-close").addEventListener("click", closeWiki);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !wiki.hidden) closeWiki();
    });
    document.addEventListener("click", function (event) {
      if (wiki.hidden || !event.target.closest) return;
      if (event.target.closest(".wiki") || event.target.closest("button.cite")) return;
      closeWiki();
    });
  }
  window.addEventListener("resize", sync);
  if (window.ResizeObserver && header) new ResizeObserver(sync).observe(header);
  if (window.ResizeObserver && toc) new ResizeObserver(sync).observe(toc);
  narrow.addEventListener("change", sync);
  sync();
})();
