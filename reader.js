(function () {
  var header = document.querySelector("header.reader");
  var toc = document.querySelector("nav.toc");
  var root = document.documentElement;
  var english = /^en/i.test(root.lang || "");
  var narrow = window.matchMedia("(max-width: 960px)");
  function ui(zh, en) { return english ? en : zh; }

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

  bind(header, header && header.querySelector(".bar-toggle"), "reader-bar-collapsed", ui("展开导航", "Show navigation"), ui("收起", "Hide"));
  bind(toc, toc && toc.querySelector(".toc-toggle"), "reader-toc-collapsed", ui("打开", "Open"), ui("收起", "Hide"));

  var plates = document.querySelectorAll("figure.plate img");
  if (plates.length) {
    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.innerHTML = '<button type="button" class="lightbox-close">' + ui("关闭", "Close") + '</button><img alt=""><p></p>';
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
        buffer.textContent = ui("插图加载中", "Loading figure");
        source.after(buffer);
        source.addEventListener("load", function () {
          figure.classList.remove("is-loading");
          buffer.remove();
        });
        source.addEventListener("error", function () {
          figure.classList.add("is-error");
          buffer.textContent = ui("插图未能载入", "The figure did not load");
        });
      }
      source.tabIndex = 0;
      source.setAttribute("role", "button");
      source.title = ui("点击放大", "Click to enlarge");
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
  var dock = document.createElement("div");
  dock.className = "card-dock";
  dock.setAttribute("aria-label", ui("打开的卡片", "Open cards"));
  document.body.appendChild(dock);
  var openCards = [];
  var libraries = {};
  var zTop = 40;
  function loadJson(name) {
    if (libraries[name]) return Promise.resolve(libraries[name]);
    var path = location.pathname;
    var prefix = path.indexOf("/text/") !== -1 ? "../" : "./";
    return fetch(new URL(prefix + name, document.baseURI).href).then(function (res) {
      if (!res.ok) throw new Error(name);
      return res.json();
    }).then(function (data) {
      libraries[name] = data;
      return data;
    });
  }
  function pane(card) {
    var item = document.createElement("article");
    item.className = "card-pane";
    item.dataset.key = card.key;
    var bar = document.createElement("div");
    bar.className = "card-bar";
    var kicker = document.createElement("p");
    kicker.className = "card-kicker";
    kicker.textContent = card.kicker;
    var close = document.createElement("button");
    close.type = "button";
    close.className = "card-close";
    close.textContent = ui("关闭", "Close");
    bar.appendChild(kicker);
    bar.appendChild(close);
    var body = document.createElement("div");
    body.className = "card-body";
    if (card.wait) {
      body.innerHTML = '<p class="card-wait">' + ui("卡片载入中", "Loading") + '</p>';
    } else {
      card.fill(body);
    }
    item.appendChild(bar);
    item.appendChild(body);
    return item;
  }
  function layoutCards(items) {
    var margin = 16;
    var bottom = window.innerHeight - margin;
    var parked = 0;
    for (var index = openCards.length - 1; index >= 0; index--) {
      var card = openCards[index];
      var item = items[index];
      item.style.zIndex = String(card.z || 30 + index);
      if (card.moved) {
        item.style.left = card.x + "px";
        item.style.top = card.y + "px";
        continue;
      }
      var y = bottom - item.offsetHeight;
      if (y < margin) {
        y = margin + parked * 46;
        parked += 1;
      } else {
        bottom = y - 10;
      }
      card.x = Math.max(margin, window.innerWidth - item.offsetWidth - margin);
      card.y = y;
      item.style.left = card.x + "px";
      item.style.top = card.y + "px";
    }
  }
  function bindDrag(item, card) {
    var bar = item.querySelector(".card-bar");
    bar.addEventListener("pointerdown", function (event) {
      if (event.button !== 0 || event.target.closest(".card-close")) return;
      event.preventDefault();
      var rect = item.getBoundingClientRect();
      var dx = event.clientX - rect.left;
      var dy = event.clientY - rect.top;
      card.moved = true;
      card.z = ++zTop;
      item.style.zIndex = String(card.z);
      item.classList.add("is-dragging");
      function move(e) {
        var x = e.clientX - dx;
        var y = e.clientY - dy;
        x = Math.max(8, Math.min(window.innerWidth - item.offsetWidth - 8, x));
        y = Math.max(8, Math.min(window.innerHeight - 48, y));
        card.x = x;
        card.y = y;
        item.style.left = x + "px";
        item.style.top = y + "px";
      }
      function end() {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", end);
        item.classList.remove("is-dragging");
      }
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", end);
    });
  }
  var cardMathQueue = Promise.resolve();
  function renderDock() {
    if (window.MathJax && window.MathJax.typesetClear) window.MathJax.typesetClear([dock]);
    dock.replaceChildren();
    var items = openCards.map(function (card) {
      var item = pane(card);
      dock.appendChild(item);
      bindDrag(item, card);
      return item;
    });
    layoutCards(items);
    if (window.MathJax && window.MathJax.startup) {
      cardMathQueue = cardMathQueue.then(function () {
        return window.MathJax.startup.promise;
      }).then(function () {
        if (window.MathJax.typesetPromise) return window.MathJax.typesetPromise([dock]);
      }).then(function () {
        layoutCards(Array.from(dock.querySelectorAll(".card-pane")));
      }).catch(function () {});
    }
  }
  function remember(card, asSet) {
    if (asSet) openCards = [];
    var existing = openCards.findIndex(function (item) { return item.key === card.key; });
    if (existing >= 0) {
      var prior = openCards[existing];
      card.x = prior.x;
      card.y = prior.y;
      card.moved = prior.moved;
      card.z = prior.z;
      openCards.splice(existing, 1);
    }
    openCards.push(card);
    while (openCards.length > 3) openCards.shift();
    renderDock();
  }
  function fillReference(body, card) {
    var heading = document.createElement("h2");
    heading.textContent = card.title;
    body.appendChild(heading);
    card.sections.forEach(function (section) {
      var label = document.createElement("h3");
      label.textContent = section.heading;
      var block = document.createElement("div");
      block.innerHTML = section.html;
      body.appendChild(label);
      body.appendChild(block);
    });
  }
  function fillGlossary(body, entry) {
    var heading = document.createElement("h2");
    heading.textContent = entry.term;
    body.appendChild(heading);
    if (entry.english) {
      var en = document.createElement("p");
      en.className = "card-en";
      en.textContent = entry.english;
      body.appendChild(en);
    }
    var label = document.createElement("h3");
    label.textContent = ui("释义", "Definition");
    var definition = document.createElement("p");
    if (entry.definitionHtml) { definition = document.createElement("div"); definition.innerHTML = entry.definitionHtml; }
    else { definition.textContent = entry.definition; }
    body.appendChild(label);
    body.appendChild(definition);
    if (entry.note) {
      var noteLabel = document.createElement("h3");
      noteLabel.textContent = ui("辨析", "Distinctions");
      var note = document.createElement("p");
      note.textContent = entry.note;
      body.appendChild(noteLabel);
      body.appendChild(note);
    }
    var place = document.createElement("p");
    place.className = "card-meta";
    var bits = [];
    if (entry.definitionNo) bits.push(ui("定义 ", "Definition ") + entry.definitionNo);
    if (entry.chapter) bits.push(english ? "Chapter " + entry.chapter : "第" + entry.chapter + "章");
    place.textContent = bits.join(" · ");
    if (place.textContent) body.appendChild(place);
    if (entry.source) {
      var sourceLink = document.createElement("a");
      sourceLink.href = entry.source;
      sourceLink.textContent = ui("在正文中阅读", "Read in the chapter");
      body.appendChild(sourceLink);
    }
  }
  function openReferences(ids, asSet) {
    var chosen = ids.filter(Boolean).slice(0, 3);
    if (!chosen.length) return;
    if (asSet) openCards = [];
    chosen.forEach(function (id) {
      remember({
        key: "ref:" + id,
        kicker: ui("文献", "Reference"),
        wait: true,
        fill: function (body) { body.innerHTML = '<p class="card-wait">' + ui("卡片载入中", "Loading") + '</p>'; }
      }, false);
    });
    loadJson("cards.json").then(function (data) {
      chosen.forEach(function (id) {
        var card = data[id];
        var slot = openCards.find(function (item) { return item.key === "ref:" + id; });
        if (!slot) return;
        if (!card) {
          slot.wait = false;
          slot.fill = function (body) {
            var missing = document.createElement("p");
            missing.textContent = ui("这张卡片没有载入。", "This card did not load.");
            body.appendChild(missing);
          };
          return;
        }
        slot.wait = false;
        slot.fill = function (body) { fillReference(body, card); };
      });
      renderDock();
    }).catch(function () {
      chosen.forEach(function (id) {
        var slot = openCards.find(function (item) { return item.key === "ref:" + id; });
        if (!slot) return;
        slot.wait = false;
        slot.fill = function (body) {
          var missing = document.createElement("p");
          missing.textContent = ui("卡片未能载入。", "The card did not load.");
          body.appendChild(missing);
        };
      });
      renderDock();
    });
  }
  function openGlossary(ids, asSet) {
    var chosen = ids.filter(Boolean).slice(0, 3);
    if (!chosen.length) return;
    if (asSet) openCards = [];
    chosen.forEach(function (id) {
      remember({
        key: "gloss:" + id,
        kicker: ui("术语", "Glossary"),
        wait: true,
        fill: function (body) { body.innerHTML = '<p class="card-wait">' + ui("卡片载入中", "Loading") + '</p>'; }
      }, false);
    });
    loadJson("glossary.json").then(function (data) {
      chosen.forEach(function (id) {
        var entry = data[id];
        var slot = openCards.find(function (item) { return item.key === "gloss:" + id; });
        if (!slot) return;
        slot.wait = false;
        slot.fill = entry ? function (body) { fillGlossary(body, entry); } : function (body) {
          var missing = document.createElement("p");
          missing.textContent = ui("这条术语没有载入。", "This glossary entry did not load.");
          body.appendChild(missing);
        };
      });
      renderDock();
    }).catch(function () {
      chosen.forEach(function (id) {
        var slot = openCards.find(function (item) { return item.key === "gloss:" + id; });
        if (!slot) return;
        slot.wait = false;
        slot.fill = function (body) {
          var message = document.createElement("p");
          message.textContent = ui("卡片未能载入，请关闭后重试。", "The card could not load. Close it and try again.");
          body.appendChild(message);
        };
      });
      renderDock();
    });
  }
  function fillArgument(body, entry) {
    var heading = document.createElement("h2");
    heading.textContent = entry.title;
    body.appendChild(heading);
    if (entry.name) {
      var name = document.createElement("p");
      name.className = "card-en";
      name.textContent = entry.name;
      body.appendChild(name);
    }
    if (entry.place) {
      var place = document.createElement("p");
      place.className = "card-meta";
      place.textContent = entry.place;
      body.appendChild(place);
    }
    var block = document.createElement("div");
    block.innerHTML = entry.html;
    body.appendChild(block);
    if (entry.priors) {
      var label = document.createElement("h3");
      label.textContent = ui("块内点名", "Named in the block");
      var priors = document.createElement("p");
      priors.textContent = entry.priors;
      body.appendChild(label);
      body.appendChild(priors);
    }
  }
  function openArguments(ids, asSet) {
    var chosen = ids.filter(Boolean).slice(0, 3);
    if (!chosen.length) return;
    if (asSet) openCards = [];
    chosen.forEach(function (id) {
      remember({
        key: "arg:" + id,
        kicker: ui("论证", "Argument"),
        wait: true,
        fill: function (body) { body.innerHTML = '<p class="card-wait">' + ui("卡片载入中", "Loading") + '</p>'; }
      }, false);
    });
    loadJson("arguments.json").then(function (data) {
      chosen.forEach(function (id) {
        var entry = data[id];
        var slot = openCards.find(function (item) { return item.key === "arg:" + id; });
        if (!slot) return;
        slot.wait = false;
        slot.fill = entry ? function (body) { fillArgument(body, entry); } : function (body) {
          var missing = document.createElement("p");
          missing.textContent = ui("这条论证没有载入。", "This argument did not load.");
          body.appendChild(missing);
        };
      });
      renderDock();
    }).catch(function () {
      chosen.forEach(function (id) {
        var slot = openCards.find(function (item) { return item.key === "arg:" + id; });
        if (!slot) return;
        slot.wait = false;
        slot.fill = function (body) {
          var message = document.createElement("p");
          message.textContent = ui("卡片未能载入，请关闭后重试。", "The card could not load. Close it and try again.");
          body.appendChild(message);
        };
      });
      renderDock();
    });
  }
  function openNote(link) {
    var id = (link.getAttribute("href") || "").replace(/^#/, "");
    var source = document.getElementById(id);
    if (!source) return;
    var number = (link.textContent || "").trim() || id;
    remember({
      key: "note:" + id,
      kicker: ui("注释", "Note"),
      fill: function (body) {
        var heading = document.createElement("h2");
        heading.textContent = ui("注 ", "Note ") + number;
        var block = document.createElement("div");
        block.innerHTML = source.innerHTML;
        block.querySelectorAll(".footnote-back").forEach(function (back) { back.remove(); });
        body.appendChild(heading);
        body.appendChild(block);
      }
    }, false);
  }
  document.addEventListener("click", function (event) {
    if (!event.target.closest) return;
    var closer = event.target.closest(".card-close");
    if (closer) {
      var key = closer.closest(".card-pane").dataset.key;
      openCards = openCards.filter(function (item) { return item.key !== key; });
      renderDock();
      return;
    }
    var info = event.target.closest("button.info");
    if (info) {
      var argumentIds = (info.getAttribute("data-argument") || "").split("|").filter(Boolean);
      if (argumentIds.length) {
        openArguments(argumentIds, argumentIds.length > 1);
        return;
      }
      var glossaryIds = (info.getAttribute("data-glossary") || "").split("|").filter(Boolean);
      openGlossary(glossaryIds, glossaryIds.length > 1);
      return;
    }
    var cite = event.target.closest("button.cite");
    if (cite) {
      var citeIds = (cite.getAttribute("data-cards") || "").split(/\s+/).filter(Boolean);
      openReferences(citeIds, citeIds.length > 1);
      return;
    }
    var note = event.target.closest("a.footnote-ref");
    if (note) {
      event.preventDefault();
      openNote(note);
    }
  });
  document.addEventListener("keydown", function (event) {
    var lightbox = document.querySelector(".lightbox");
    if (event.key === "Escape" && openCards.length && !(lightbox && !lightbox.hidden)) {
      openCards.pop();
      renderDock();
    }
  });
  window.addEventListener("resize", function () {
    layoutCards(openCards.map(function (card) {
      return dock.querySelector('.card-pane[data-key="' + CSS.escape(card.key) + '"]');
    }));
  });
  window.addEventListener("resize", sync);
  if (window.ResizeObserver && header) new ResizeObserver(sync).observe(header);
  if (window.ResizeObserver && toc) new ResizeObserver(sync).observe(toc);
  narrow.addEventListener("change", sync);
  sync();
})();
