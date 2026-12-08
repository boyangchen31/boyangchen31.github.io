// Beyond Numbers — small runtime: timecode, scroll reveals, reading progress.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Running SMPTE-style timecode at 24 fps
  var tcs = document.querySelectorAll('[data-tc]');
  if (tcs.length) {
    var t0 = performance.now();
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var tick = function () {
      var f = Math.floor((performance.now() - t0) / 1000 * 24);
      var s = pad(Math.floor(f / 86400)) + ':' + pad(Math.floor(f / 1440) % 60) + ':' + pad(Math.floor(f / 24) % 60) + ':' + pad(f % 24);
      tcs.forEach(function (el) { el.textContent = s; });
    };
    tick();
    if (!reduce) setInterval(tick, 1000 / 24);
  }

  // Reveal on scroll (fallback for browsers without CSS scroll timelines)
  var targets = document.querySelectorAll('.reveal, .lite, .open');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Number the article subheads like scenes
  document.querySelectorAll('.prose h2').forEach(function (h, i) {
    h.setAttribute('data-n', 'SCENE ' + String(i + 1).padStart(2, '0'));
  });

  // Reading progress bar
  var bar = document.querySelector('.progress');
  if (bar) {
    var upd = function () {
      var h = document.documentElement;
      var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
    };
    window.addEventListener('scroll', upd, { passive: true });
    upd();
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
