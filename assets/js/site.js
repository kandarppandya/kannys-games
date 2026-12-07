/* Kanny's Games: tiny enhancement script.
   1) Play menu dismissal, 2) restrained scroll reveals, 3) homepage ambient colour that follows the game in view. */
(function () {
  /* Play menu: close on outside click or Escape (it already works without this) */
  var menus = document.querySelectorAll('details.play-menu');
  document.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
  });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || reduce) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var amb = document.getElementById('amb');
  function setAmb(v) {
    if (!amb || !v) return;
    var p = v.split('|');
    amb.style.setProperty('--amb-a', p[0]);
    amb.style.setProperty('--amb-b', p[1]);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      var host = e.target.closest('[data-amb]');
      if (host) setAmb(host.getAttribute('data-amb'));
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  els.forEach(function (el) { io.observe(el); });
  document.querySelectorAll('.card[data-amb]').forEach(function (c) {
    c.addEventListener('mouseenter', function () { setAmb(c.getAttribute('data-amb')); });
    c.addEventListener('focus', function () { setAmb(c.getAttribute('data-amb')); });
  });
})();
