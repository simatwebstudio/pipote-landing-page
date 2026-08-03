(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getRomeTime(date) {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Rome',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(date || new Date());
    var values = {};
    parts.forEach(function (part) { values[part.type] = part.value; });
    return {
      weekday: values.weekday,
      minutes: (Number(values.hour) * 60) + Number(values.minute)
    };
  }

  /** Restituisce true durante l'orario di apertura, nel fuso Europe/Rome. */
  function isOpen(date) {
    var now = getRomeTime(date || new Date());
    return now.weekday !== 'Mon' && now.minutes >= 19 * 60 && now.minutes < (23 * 60) + 30;
  }

  window.isOpen = isOpen;

  function initOpenStatus() {
    var status = document.querySelector('[data-open-status]');
    var text = document.querySelector('[data-open-status-text]');
    if (!status || !text) { return; }

    function update() {
      var now = getRomeTime(new Date());
      var open = isOpen();
      var message;

      if (open) {
        message = 'Aperto ora · fino alle 23:30';
      } else if (now.weekday === 'Mon') {
        message = 'Chiuso ora · riapre martedì alle 19:00';
      } else if (now.minutes < 19 * 60) {
        message = 'Chiuso ora · apre oggi alle 19:00';
      } else if (now.weekday === 'Sun') {
        message = 'Chiuso ora · riapre martedì alle 19:00';
      } else {
        message = 'Chiuso ora · riapre domani alle 19:00';
      }

      status.classList.toggle('is-open', open);
      status.classList.toggle('is-closed', !open);
      text.textContent = message;
    }

    update();
    window.setInterval(update, 60000);
  }

  function initNavigation() {
    var nav = document.querySelector('.fh-nav-sm');
    var toggle = document.querySelector('.fh-nav-sm__toggle');
    if (!nav || !toggle) { return; }

    function closeMenu() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Apri il menu');
    }

    toggle.addEventListener('click', function () {
      var willOpen = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
      toggle.setAttribute('aria-label', willOpen ? 'Chiudi il menu' : 'Apri il menu');
    });

    nav.querySelectorAll('.fh-nav-sm__links a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (nav.classList.contains('is-open') && !nav.contains(event.target)) { closeMenu(); }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 720) { closeMenu(); }
    });
  }

  function initHeroVideo() {
    var heroVideo = document.querySelector('.fh-hero-vd__video');
    if (!heroVideo) { return; }

    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.autoplay = true;
    heroVideo.playsInline = true;
    heroVideo.setAttribute('muted', '');
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('webkit-playsinline', '');

    function showVideo() {
      heroVideo.classList.add('is-playing');
    }

    function showPoster() {
      heroVideo.classList.remove('is-playing');
    }

    function playHeroVideo() {
      if (document.hidden) { return; }
      var playback = heroVideo.play();
      if (playback && typeof playback.catch === 'function') {
        playback.then(showVideo).catch(showPoster);
      }
    }

    heroVideo.addEventListener('playing', showVideo);
    heroVideo.addEventListener('pause', showPoster);
    heroVideo.addEventListener('error', showPoster);
    heroVideo.addEventListener('canplay', playHeroVideo, { once: true });
    playHeroVideo();

    /* iOS in risparmio energetico può bloccare l'autoplay: il primo gesto riprova. */
    ['touchstart', 'pointerdown', 'keydown'].forEach(function (eventName) {
      document.addEventListener(eventName, playHeroVideo, { once: true, passive: eventName !== 'keydown' });
    });

    window.addEventListener('pageshow', playHeroVideo);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { heroVideo.pause(); } else { playHeroVideo(); }
    });
  }

  function initReveals() {
    var reveals = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (element) { element.classList.add('is-in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (element) { observer.observe(element); });
  }

  function initDishCarousel() {
    var carousel = document.querySelector('.fh-dish-cr');
    if (!carousel) { return; }

    var viewport = carousel.querySelector('.fh-dish-cr__viewport');
    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.fh-dish-cr__slide'));
    var previousButton = carousel.querySelector('.fh-dish-cr__arrow--prev');
    var nextButton = carousel.querySelector('.fh-dish-cr__arrow--next');
    var dots = Array.prototype.slice.call(carousel.querySelectorAll('.fh-dish-cr__dots button'));
    var status = carousel.querySelector('.fh-dish-cr__status');
    var current = 0;
    var ticking = false;

    function updateCurrent(index) {
      current = index;
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle('is-active', dotIndex === current);
        if (dotIndex === current) { dot.setAttribute('aria-current', 'true'); }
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
        behavior: reduceMotion ? 'auto' : 'smooth'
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

    previousButton.addEventListener('click', function () { goTo(current - 1); });
    nextButton.addEventListener('click', function () { goTo(current + 1); });
    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () { goTo(index); });
    });
    viewport.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); goTo(current + 1); }
    });
    viewport.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(detectCurrent); }
    }, { passive: true });
    window.addEventListener('resize', detectCurrent);
  }

  function initInteriors() {
    var interiors = document.querySelector('.fh-int-fd');
    if (!interiors || reduceMotion) { return; }

    var slides = Array.prototype.slice.call(interiors.querySelectorAll('.fh-int-fd__slide'));
    var progress = Array.prototype.slice.call(interiors.querySelectorAll('.fh-int-fd__progress span'));
    var current = 0;
    var timer = null;
    var inView = false;

    function show(index) {
      current = index;
      slides.forEach(function (slide, slideIndex) { slide.classList.toggle('is-active', slideIndex === current); });
      progress.forEach(function (bar, barIndex) { bar.classList.toggle('is-active', barIndex === current); });
    }

    function start() {
      if (timer || document.hidden || !inView) { return; }
      timer = window.setInterval(function () { show((current + 1) % slides.length); }, 4500);
    }

    function stop() {
      if (!timer) { return; }
      window.clearInterval(timer);
      timer = null;
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) { start(); } else { stop(); }
      }, { threshold: 0.2 });
      observer.observe(interiors);
    } else {
      inView = true;
      start();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { start(); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initHeroVideo();
    initReveals();
    initDishCarousel();
    initInteriors();
    initOpenStatus();
  });
})();
