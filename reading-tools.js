/* Reading position stays in this browser, separately for each language. */
(function () {
  var english = /^en/i.test(document.documentElement.lang);
  var key = 'paper-reading-position-' + (english ? 'en' : 'zh');
  var article = document.querySelector('.reader-layout article');
  var contents = document.querySelector('.contents');
  var saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch (e) {}
  if (contents && saved) {
    // Only offer destinations that actually appear in this edition's contents.
    var destination = Array.from(contents.querySelectorAll('a')).find(function (a) {
      var savedName = (saved.path || "").split("/").pop();
      return a.pathname === saved.path || (savedName && a.pathname.split("/").pop() === savedName);
    });
    if (destination) {
      var resume = document.createElement('a');
      resume.className = 'resume-reading';
      resume.href = destination.href + (saved.id ? '#' + encodeURIComponent(saved.id) : '');
      resume.textContent = (english ? 'Continue reading: ' : '继续阅读：') + destination.textContent.trim();
      document.querySelector('.actions').after(resume);
    }
  }
  if (!article) return;
  var skip = document.createElement('a');
  article.id = article.id || 'reading-text';
  article.tabIndex = -1;
  skip.className = 'skip-reading';
  skip.href = '#' + article.id;
  skip.textContent = english ? 'Skip to reading text' : '跳至正文';
  document.body.prepend(skip);
  var progress = document.createElement('progress');
  progress.className = 'reading-progress';
  progress.max = 100;
  progress.setAttribute('aria-label', english ? 'Chapter reading progress' : '本章阅读进度');
  document.body.appendChild(progress);
  var headings = Array.from(article.querySelectorAll('h2[id], h3[id], h4[id]'));
  var position = null;
  var pending = false;
  function update() {
    pending = false;
    var top = article.getBoundingClientRect().top + window.scrollY;
    var distance = article.offsetHeight - window.innerHeight;
    progress.value = distance > 0 ? Math.max(0, Math.min(100, (window.scrollY - top) / distance * 100)) : 100;
    var padding = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--scroll-pad')) || 24;
    var current = null;
    headings.forEach(function (heading) {
      if (heading.getBoundingClientRect().top <= padding + 48) current = heading;
    });
    position = { path: location.pathname, id: current ? current.id : '' };
  }
  function save() {
    if (position) try { localStorage.setItem(key, JSON.stringify(position)); } catch (e) {}
  }
  window.addEventListener('scroll', function () {
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', function () { if (document.hidden) save(); });
  if (window.ResizeObserver) new ResizeObserver(update).observe(article);
  update();
})();
