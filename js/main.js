(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  var header = document.querySelector('.site-header');
  var toggle = document.getElementById('menuToggle');
  var nav = document.querySelector('.main-nav');
  var drop = document.querySelector('.phase-dropdown');
  var phaseBtn = document.querySelector('.phase-button');
  var mq = window.matchMedia('(max-width:1000px)');

  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle('open', open);
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('nav-locked', open && mq.matches);
    if (!open && drop) {
      drop.classList.remove('open');
      if (phaseBtn) phaseBtn.setAttribute('aria-expanded', 'false');
    }
  }

  if (toggle && nav) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(!nav.classList.contains('open'));
    });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a) setMenu(false);
    });
  }

  if (phaseBtn && drop) {
    phaseBtn.setAttribute('aria-expanded', 'false');
    phaseBtn.setAttribute('aria-haspopup', 'true');
    phaseBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = drop.classList.toggle('open');
      phaseBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  document.addEventListener('click', function (e) {
    if (drop && !drop.contains(e.target)) {
      drop.classList.remove('open');
      if (phaseBtn) phaseBtn.setAttribute('aria-expanded', 'false');
    }
    if (nav && toggle && nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setMenu(false);
      if (drop) drop.classList.remove('open');
    }
  });

  function onResize() {
    if (!mq.matches) setMenu(false);
  }
  if (mq.addEventListener) mq.addEventListener('change', onResize);
  else if (mq.addListener) mq.addListener(onResize);

  /* Highlight the current page in the nav */
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav > a').forEach(function (a) {
    var file = (a.getAttribute('href') || '').split('/').pop();
    if (file === here) a.setAttribute('aria-current', 'page');
  });

  /* Header + back-to-top on scroll */
  var topBtn = document.createElement('button');
  topBtn.className = 'back-to-top';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '&uarr;';
  document.body.appendChild(topBtn);
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  var ticking = false;
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 30);
    topBtn.classList.toggle('show', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* Reveal on scroll (progressive enhancement) */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
    var targets = document.querySelectorAll('.home-intro-content,.phases-header,.home-phase-card,.home-feature-card,.location-preview,.final-card,.info-card,.photo-card,.phase-detail-card,.feature-card,.section-heading,.location-panel,.map-frame,.contact-card,.contact-form,.gallery-item');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  /* Homepage background slideshow */
  var heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var heroIndex = 0;
    window.setInterval(function () {
      heroSlides[heroIndex].classList.remove('active');
      heroIndex = (heroIndex + 1) % heroSlides.length;
      heroSlides[heroIndex].classList.add('active');
    }, 5000);
  }

  /* Contact form (static demo) */
  var form = document.getElementById('contactForm');
  var msg = document.getElementById('formMessage');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      msg.classList.add('show');
      form.reset();
      msg.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }
})();
