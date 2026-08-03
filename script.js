(function () {
  'use strict';

  /* ---- Reveal on scroll (parallax-light, disattivato con reduced motion) ---- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var heroVideo = document.querySelector('.fh-hero-vd__video');
  if (heroVideo) {
    function playHeroVideo() {
      var playback = heroVideo.play();
      if (playback && typeof playback.catch === 'function') { playback.catch(function () {}); }
    }
    if (reduce) {
      heroVideo.pause();
    } else {
      playHeroVideo();
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) { heroVideo.pause(); } else { playHeroVideo(); }
      });
    }
  }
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

  /* ---- Carosello piatti: frecce, indicatori, tastiera e swipe ---- */
  var carousel = document.querySelector('.fh-dish-cr');
  if (carousel) {
    var viewport = carousel.querySelector('.fh-dish-cr__viewport');
    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.fh-dish-cr__slide'));
    var prev = carousel.querySelector('.fh-dish-cr__arrow--prev');
    var next = carousel.querySelector('.fh-dish-cr__arrow--next');
    var dots = Array.prototype.slice.call(carousel.querySelectorAll('.fh-dish-cr__dots button'));
    var status = carousel.querySelector('.fh-dish-cr__status');
    var current = 0;
    var ticking = false;

    function updateCurrent(index) {
      if (index === current && dots[index].classList.contains('is-active')) { return; }
      current = index;
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === current);
        if (i === current) { dot.setAttribute('aria-current', 'true'); }
        else { dot.removeAttribute('aria-current'); }
      });
      status.textContent = 'Foto ' + (current + 1) + ' di ' + slides.length;
    }

    function goTo(index) {
      var destination = (index + slides.length) % slides.length;
      var viewportRect = viewport.getBoundingClientRect();
      var slideRect = slides[destination].getBoundingClientRect();
      viewport.scrollTo({
        left: viewport.scrollLeft + slideRect.left - viewportRect.left,
        behavior: reduce ? 'auto' : 'smooth'
      });
      updateCurrent(destination);
    }

    function detectCurrent() {
      var viewportLeft = viewport.getBoundingClientRect().left;
      var nearest = 0;
      var distance = Infinity;
      slides.forEach(function (slide, index) {
        var candidate = Math.abs(slide.getBoundingClientRect().left - viewportLeft);
        if (candidate < distance) { distance = candidate; nearest = index; }
      });
      updateCurrent(nearest);
      ticking = false;
    }

    prev.addEventListener('click', function () { goTo(current - 1); });
    next.addEventListener('click', function () { goTo(current + 1); });
    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () { goTo(index); });
    });
    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
    });
    viewport.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(detectCurrent); }
    }, { passive: true });
    window.addEventListener('resize', detectCurrent);
  }

  /* ---- Interni: slideshow automatico con dissolvenza ---- */
  var interiors = document.querySelector('.fh-int-fd');
  if (interiors && !reduce) {
    var interiorSlides = Array.prototype.slice.call(interiors.querySelectorAll('.fh-int-fd__slide'));
    var interiorProgress = Array.prototype.slice.call(interiors.querySelectorAll('.fh-int-fd__progress span'));
    var interiorIndex = 0;
    var interiorTimer = null;
    var interiorInView = false;

    function showInterior(index) {
      interiorIndex = index;
      interiorSlides.forEach(function (slide, i) { slide.classList.toggle('is-active', i === interiorIndex); });
      interiorProgress.forEach(function (bar, i) { bar.classList.toggle('is-active', i === interiorIndex); });
    }

    function startInteriors() {
      if (interiorTimer || document.hidden || !interiorInView) { return; }
      interiorTimer = window.setInterval(function () {
        showInterior((interiorIndex + 1) % interiorSlides.length);
      }, 4500);
    }

    function stopInteriors() {
      if (!interiorTimer) { return; }
      window.clearInterval(interiorTimer);
      interiorTimer = null;
    }

    if ('IntersectionObserver' in window) {
      var interiorObserver = new IntersectionObserver(function (entries) {
        interiorInView = entries[0].isIntersecting;
        if (interiorInView) { startInteriors(); } else { stopInteriors(); }
      }, { threshold: 0.2 });
      interiorObserver.observe(interiors);
    } else {
      interiorInView = true;
      startInteriors();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stopInteriors(); } else { startInteriors(); }
    });
  }
})();
