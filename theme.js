/* Evolink: light/dark theme switch. Default = system; choice saved in localStorage. */
(function () {
  var KEY = 'evolink_theme', root = document.documentElement;
  var LBL = { es: ['Cambiar a tema claro', 'Cambiar a tema oscuro'], en: ['Switch to light theme', 'Switch to dark theme'], ru: ['Светлая тема', 'Тёмная тема'] };
  function sys() { return window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'; }
  function saved() { try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch (e) { return null; } }
  function cur() { return root.getAttribute('data-theme') || sys(); }
  function meta(t) { var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', t === 'light' ? '#f3fafa' : '#050d10'); }
  var s = saved(); if (s) { root.setAttribute('data-theme', s); meta(s); }
  var SUN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  function lang() { var l = (root.lang || 'es').slice(0, 2); return LBL[l] ? l : 'es'; }
  function paint(b) { var t = cur(); if (!b.firstChild) b.innerHTML = '<span class="tt-i tt-sun">' + SUN + '</span><span class="tt-i tt-moon">' + MOON + '</span><span class="tt-knob"><span class="tt-k tt-ksun">' + SUN + '</span><span class="tt-k tt-kmoon">' + MOON + '</span></span>'; b.setAttribute('aria-checked', t === 'dark' ? 'true' : 'false'); b.setAttribute('data-on', t); var l = LBL[lang()][t === 'dark' ? 0 : 1]; b.setAttribute('aria-label', l); b.title = l; }
  function init() {
    var box = document.querySelector('.header-right'); if (!box) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'theme-btn'; b.setAttribute('role', 'switch');
    paint(b);
    b.addEventListener('click', function () {
      var n = cur() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', n); meta(n);
      try { localStorage.setItem(KEY, n); } catch (e) {}
      paint(b);
    });
    box.insertBefore(b, box.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
