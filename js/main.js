/*!
 * NOVAIQ — main.js
 * Vanilla JS only. No frameworks, no build step. Every effect here is
 * progressive enhancement: the page is fully usable with this file removed
 * (nav links still jump via native anchors, the AI assistant still opens via
 * its checkbox, hidden content is never left invisible without JS).
 */
(function () {
  'use strict';

  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersReducedMotion = reduceMotionQuery.matches;

  /* ---------------------------------------------------------------------
     Smooth scrolling navigation
     Applies to every in-page anchor link (header nav, mobile menu, footer
     CTAs, workflow footer link) — not just the primary nav.
  --------------------------------------------------------------------- */
  function initSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    var mobileMenuToggle = document.getElementById('mobile-menu-toggle');

    links.forEach(function (link) {
      link.addEventListener('click', function (event) {
        var targetId = link.getAttribute('href');
        var target;
        try {
          target = document.querySelector(targetId);
        } catch (err) {
          return;
        }
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });

        if (mobileMenuToggle) mobileMenuToggle.checked = false;

        if (history.pushState) {
          history.pushState(null, '', targetId);
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     Sticky navbar + background/shadow transition on scroll
     The header is already CSS `position: sticky`; this only adds a
     lifted-shadow state once the page has actually scrolled, so the
     stuck header reads as elevated above the content sliding under it.
     rAF-throttled so the scroll listener never runs more than once per
     paint.
  --------------------------------------------------------------------- */
  function initStickyHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var ticking = false;

    function update() {
      header.classList.toggle('site-header--scrolled', window.scrollY > 24);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    update();
  }

  /* ---------------------------------------------------------------------
     Active navbar highlighting
     Watches every top-level <section id="…"> and marks the matching nav
     link(s) — desktop + mobile, including cases like Solutions/Capabilities
     that intentionally share one target section — as active while that
     section owns the middle of the viewport. Also sets aria-current so
     the active state is announced, not just styled.
  --------------------------------------------------------------------- */
  function initActiveNavHighlight() {
    if (!('IntersectionObserver' in window)) return;

    // Includes #contact explicitly: it's the footer's closing CTA block,
    // not a <section> inside <main>, so it falls outside the selector below.
    var sections = document.querySelectorAll('main > section[id], footer #contact');
    var navLinks = document.querySelectorAll('.site-header__links a[href^="#"], .mobile-menu-panel a[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    var linksById = {};
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href');
      if (!linksById[id]) linksById[id] = [];
      linksById[id].push(link);
    });

    function setActive(id) {
      navLinks.forEach(function (link) {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      });
      var matches = linksById['#' + id];
      if (matches) {
        matches.forEach(function (link) {
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'true');
        });
      }
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ---------------------------------------------------------------------
     Scroll reveal / Intersection Observer animations (fade-up)
     Fades in below-the-fold content the first time it enters the
     viewport. Elements only get the `.reveal` (opacity: 0) class right
     before observing them, so if this script fails to load or IO is
     unsupported, content stays visible by default.
  --------------------------------------------------------------------- */
  function initScrollReveal() {
    var targets = document.querySelectorAll(
      '.workflow__card, .services__node, .featured-capability__intro, ' +
      '.how-it-works .section-intro, .services .section-intro'
    );
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    targets.forEach(function (el, index) {
      el.classList.add('reveal');
      if (!el.style.getPropertyValue('--reveal-index')) {
        el.style.setProperty('--reveal-index', index);
      }
    });

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -60px 0px' });

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------------------
     AI assistant open/close interaction
     The panel's visibility is still driven by the CSS checkbox hack (so
     it works with no JS at all); this layers in the behaviors a checkbox
     alone can't do — close on outside click, close on Escape, return
     focus to the toggle on close.
  --------------------------------------------------------------------- */
  function initAIAssistant() {
    var root = document.querySelector('.ai-assistant');
    var toggle = document.getElementById('ai-assistant-toggle');
    if (!root || !toggle) return;

    document.addEventListener('click', function (event) {
      if (!toggle.checked) return;
      if (root.contains(event.target)) return;
      toggle.checked = false;
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.checked) {
        toggle.checked = false;
        toggle.focus();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Button ripple interaction
     Filled buttons only (.btn--primary / .btn--secondary) — a text
     .btn--link has no surface to ripple against. Uses `currentColor` so
     the ripple automatically matches each button variant's own color.
     Skipped entirely under prefers-reduced-motion.
  --------------------------------------------------------------------- */
  function initButtonRipple() {
    if (prefersReducedMotion) return;

    var buttons = document.querySelectorAll('.btn--primary, .btn--secondary');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        var rect = btn.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height) * 2;
        var ripple = document.createElement('span');
        ripple.className = 'btn__ripple';
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';

        btn.appendChild(ripple);
        ripple.addEventListener('animationend', function () {
          ripple.remove();
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     Back-to-top button
     Reveals a fixed button once the user has scrolled past a threshold;
     clicking scrolls smoothly back to the top of the page.
  --------------------------------------------------------------------- */
  function initBackToTop() {
    var button = document.querySelector('[data-back-to-top]');
    if (!button) return;

    var ticking = false;

    function update() {
      button.classList.toggle('is-visible', window.scrollY > 480);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    update();

    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------------------------------------------------------------------
     Theme toggle (light/dark)
     data-theme on <html> is already set before first paint by the inline
     anti-flash script in index.html's <head> (reads localStorage, falls
     back to prefers-color-scheme); this only wires up the click behavior
     and keeps every [data-theme-toggle] button (desktop header + mobile
     menu) in sync with each other and with aria-pressed/aria-label.
  --------------------------------------------------------------------- */
  function initThemeToggle() {
    var toggles = document.querySelectorAll('[data-theme-toggle]');
    if (!toggles.length) return;

    var STORAGE_KEY = 'novaiq-theme';

    function reflect(theme) {
      toggles.forEach(function (btn) {
        btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
        btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      });
    }

    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (err) {}
        document.documentElement.setAttribute('data-theme', next);
        reflect(next);
      });
    });

    reflect(document.documentElement.getAttribute('data-theme') || 'light');
  }

  /* ---------------------------------------------------------------------
     Boot sequence skip
     The overlay itself plays via pure CSS (see css/components/boot-
     sequence.css) and is already hidden outright for repeat visits by the
     inline sessionStorage script in index.html, or instantly under
     prefers-reduced-motion (motion.css). This only adds a manual early-out
     for anyone who doesn't want to wait for the ~1.9s animation.
  --------------------------------------------------------------------- */
  function initBootSequence() {
    var boot = document.querySelector('[data-boot]');
    if (!boot || boot.classList.contains('boot--skip')) return;

    function skip() {
      boot.classList.add('is-skipped');
    }

    boot.addEventListener('click', skip);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') skip();
    });
  }

  function init() {
    initSmoothScroll();
    initStickyHeader();
    initActiveNavHighlight();
    initScrollReveal();
    initAIAssistant();
    initButtonRipple();
    initBackToTop();
    initThemeToggle();
    initBootSequence();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
