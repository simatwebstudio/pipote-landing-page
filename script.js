(function () {
  'use strict';

  /* ---- Menù: mostra tutto / riduci ---- */
  var toggle = document.querySelector('.fh-menu-cp__toggle');
  var full = document.getElementById('menu-full');
  if (toggle && full) {
    toggle.addEventListener('click', function () {
      var open = full.hasAttribute('hidden');
      if (open) {
        full.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.textContent = 'Riduci il menù';
      } else {
        full.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Vedi tutto il menù';
        document.getElementById('menu').scrollIntoView({ block: 'start' });
      }
    });
  }

  /* ---- Reveal on scroll (parallax-light, disattivato con reduced motion) ---- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- Lightbox per la gallery ---- */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var close = lb.querySelector('.fh-lightbox__close');
    document.querySelectorAll('.fh-gal-mo__cell img').forEach(function (img) {
      img.addEventListener('click', function () {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lb.removeAttribute('hidden');
      });
    });
    function hide() { lb.setAttribute('hidden', ''); lbImg.src = ''; }
    close.addEventListener('click', hide);
    lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  }
})();
