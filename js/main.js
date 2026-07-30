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
        if (link.classList.contains('site-header__dropdown-toggle') || link.classList.contains('megamenu__tab')) return;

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
      '.how-it-works .section-intro, .services .section-intro, ' +
      '.platform__panel, .enterprise-ai__content, .enterprise-ai__visual-wrap, .enterprise-ai__selector, .carousel__tilt, .site-footer__closing'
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
        // Keep every reveal group snappy: a global index makes lower-page
        // sections wait progressively longer as the page grows.
        el.style.setProperty('--reveal-index', index % 4);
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

  /* ---------------------------------------------------------------------
     Capability carousel
     One data set keeps the paired image and capability copy synchronized.
     Static markup remains in place as a no-script fallback; these values
     become the rendered source of truth as soon as JavaScript is available.
  --------------------------------------------------------------------- */
  function initCapabilityCarousel() {
    var carousel = document.querySelector('.featured-capability__carousel');
    if (!carousel) return;

    var capabilityData = [
      {
        eyebrow: 'Predictive Intelligence',
        title: 'Predictive Risk Modeling',
        description: 'Forecast operational and financial risk before it materializes, using models that retrain continuously against live signal.',
        bullets: ['Continuous model retraining', 'Anomaly detection at scale', 'Confidence-scored forecasts'],
        image: 'assets/images/capabilities/predectiveriskmodeling.png',
        alt: 'Predictive risk modeling visualization'
      },
      {
        eyebrow: 'Process Automation',
        title: 'Autonomous Workflow Orchestration',
        description: 'Chain decisions across systems automatically, routing to a human reviewer only where policy requires it.',
        bullets: ['Cross-system orchestration', 'Policy-based escalation', 'Zero-touch execution'],
        image: 'assets/images/capabilities/autonomousworkflowo.png',
        alt: 'Autonomous workflow orchestration visualization'
      },
      {
        eyebrow: 'Governance',
        title: 'Real-Time Compliance Monitoring',
        description: 'Every model decision is logged, explainable, and auditable against your compliance framework as it happens.',
        bullets: ['Full decision audit trail', 'Explainable model outputs', 'Automated policy checks'],
        image: 'assets/images/capabilities/realtimecompilance.png',
        alt: 'Real-time compliance monitoring visualization'
      },
      {
        eyebrow: 'Demand Intelligence',
        title: 'Adaptive Demand Forecasting',
        description: 'Blend market signal and internal telemetry into forecasts that update continuously as conditions change.',
        bullets: ['Real-time signal blending', 'Self-adjusting forecast models', 'Scenario-based planning'],
        image: 'assets/images/capabilities/adaptivedemand.png',
        alt: 'Adaptive demand forecasting visualization'
      },
      {
        eyebrow: 'Cloud Infrastructure',
        title: 'Secure Multi-Cloud Deployment',
        description: 'Deploy the same governed model pipeline across any cloud provider, with no vendor lock-in.',
        bullets: ['Provider-agnostic pipelines', 'Consistent governance controls', 'Portable model deployment'],
        image: 'assets/images/capabilities/multiclouddeployment.png',
        alt: 'Secure multi-cloud deployment visualization'
      }
    ];

    var images = carousel.querySelectorAll('.carousel__image');
    var panels = carousel.querySelectorAll('.carousel__slide');
    var radios = carousel.querySelectorAll('.carousel__radio');
    var controls = carousel.querySelectorAll('.carousel__arrow, .carousel__dot');
    var preloaded = {};
    var autoIndex = 0;

    capabilityData.forEach(function (capability, index) {
      var image = images[index];
      var panel = panels[index];
      if (image) {
        image.src = capability.image;
        image.alt = capability.alt;
        image.width = 1536;
        image.height = 1024;
      }
      if (!panel) return;
      panel.setAttribute('aria-label', 'Slide ' + (index + 1) + ' of ' + capabilityData.length + ': ' + capability.title);
      panel.querySelector('.carousel__slide-badge').lastChild.nodeValue = '\n                    ' + capability.eyebrow + '\n                  ';
      panel.querySelector('.carousel__slide-title').textContent = capability.title;
      panel.querySelector('.carousel__slide-body').textContent = capability.description;
      panel.querySelector('.carousel__slide-features').innerHTML = capability.bullets.map(function (bullet) {
        return '<li>' + bullet + '</li>';
      }).join('');
    });

    function preload(index) {
      var capability = capabilityData[index];
      if (!capability || preloaded[capability.image]) return;
      var nextImage = new Image();
      nextImage.decoding = 'async';
      nextImage.src = capability.image;
      preloaded[capability.image] = true;
    }

    function setActive(index) {
      panels.forEach(function (panel, panelIndex) {
        panel.setAttribute('aria-hidden', panelIndex === index ? 'false' : 'true');
      });
      controls.forEach(function (control) {
        var target = control.getAttribute('for');
        if (target) control.setAttribute('aria-current', target === 'capability-slide-' + (index + 1) ? 'true' : 'false');
      });
      preload((index + 1) % capabilityData.length);
      preload((index + capabilityData.length - 1) % capabilityData.length);
    }

    radios.forEach(function (radio, index) {
      radio.addEventListener('change', function () { setActive(index); });
    });

    controls.forEach(function (control) {
      control.setAttribute('tabindex', '0');
      control.setAttribute('role', 'button');
      control.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        var target = document.getElementById(control.getAttribute('for'));
        if (target) target.click();
      });
    });

    setActive(0);

    if (!prefersReducedMotion) {
      window.setInterval(function () {
        if (carousel.matches(':hover, :focus-within') || carousel.querySelector('.carousel__radio:checked')) return;
        autoIndex = (autoIndex + 1) % capabilityData.length;
        setActive(autoIndex);
      }, 4000);
    }
  }

  /* ---------------------------------------------------------------------
     Mega-Menu Tab Hover Switcher
     Switches the active preview panel when hovering over any service tab
  --------------------------------------------------------------------- */
  function initMegaMenuTabs() {
    var tabs = document.querySelectorAll('.megamenu__tab');
    var panels = document.querySelectorAll('.megamenu__panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach(function (tab) {
      function activateTab() {
        var targetId = tab.getAttribute('data-service-tab');
        if (!targetId) return;

        tabs.forEach(function (t) { t.classList.remove('is-active'); });
        panels.forEach(function (p) { p.classList.remove('is-active'); });

        tab.classList.add('is-active');
        var targetPanel = document.getElementById(targetId);
        if (targetPanel) targetPanel.classList.add('is-active');
      }

      tab.addEventListener('mouseenter', activateTab);
      tab.addEventListener('focus', activateTab);
    });
  }

  /* ---------------------------------------------------------------------
     Enterprise AI indexed selector
     Keeps the architectural visual and the accessible selector in sync.
  --------------------------------------------------------------------- */
  function initEnterpriseAiSelector() {
    var section = document.getElementById('enterprise-ai');
    if (!section) return;

    var choices = section.querySelectorAll('.enterprise-ai__choice');
    var nodes = section.querySelectorAll('[data-enterprise-node]');
    var title = section.querySelector('[data-enterprise-title]');
    var description = section.querySelector('[data-enterprise-description]');
    if (!choices.length || !title || !description) return;

    function activate(choice) {
      var area = choice.getAttribute('data-enterprise-area');
      choices.forEach(function (item) {
        var active = item === choice;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      nodes.forEach(function (node) {
        node.classList.toggle('is-active', node.getAttribute('data-enterprise-node') === area);
      });
      title.textContent = choice.getAttribute('data-title');
      description.textContent = choice.getAttribute('data-description');
    }

    choices.forEach(function (choice, index) {
      choice.addEventListener('click', function () { activate(choice); });
      choice.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') return;
        event.preventDefault();
        var next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % choices.length;
        if (event.key === 'ArrowLeft') next = (index + choices.length - 1) % choices.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = choices.length - 1;
        choices[next].focus();
        activate(choices[next]);
      });
    });

    activate(choices[0]);
  }

  /* ---------------------------------------------------------------------
     Desktop dropdown navigation
     Top-level links act as click disclosures: first click opens, second
     click closes. Submenu links retain their normal in-page navigation.
  --------------------------------------------------------------------- */
  function initDropdownNavigation() {
    var items = document.querySelectorAll('.site-header__dropdown-item');
    if (!items.length) return;

    function setOpen(item, open) {
      var toggle = item.querySelector('.site-header__dropdown-toggle');
      item.classList.toggle('is-open', open);
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
    }

    function closeAll(except) {
      items.forEach(function (item) {
        if (item !== except) setOpen(item, false);
      });
    }

    items.forEach(function (item) {
      var toggle = item.querySelector('.site-header__dropdown-toggle');
      if (!toggle) return;

      toggle.addEventListener('click', function (event) {
        event.preventDefault();
        var willOpen = !item.classList.contains('is-open');
        closeAll(item);
        setOpen(item, willOpen);
      });
    });

    document.addEventListener('click', function (event) {
      if (!event.target.closest('.site-header__dropdown-item')) closeAll();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeAll();
    });
  }

  /* Independent Product Engineering mega menu. This deliberately has no
     connection to the Home-page Services section or its legacy selectors. */
  function initProductEngineeringMenu() {
    var item = document.querySelector('.product-engineering-nav');
    if (!item) return;
    var trigger = item.querySelector('#product-engineering-trigger');
    var menu = item.querySelector('#product-engineering-menu');
    var categories = item.querySelectorAll('[data-product-category]');
    var panels = item.querySelectorAll('[data-product-panel]');
    var closeTimer;

    function setOpen(open) {
      item.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      if (open) document.dispatchEvent(new CustomEvent('novaiq-mega-open', { detail: 'product-engineering' }));
    }
    function activate(name) {
      categories.forEach(function (category) {
        var active = category.dataset.productCategory === name;
        category.classList.toggle('is-active', active);
        category.setAttribute('aria-selected', String(active));
      });
      panels.forEach(function (panel) { panel.classList.toggle('is-active', panel.dataset.productPanel === name); });
    }
    trigger.addEventListener('click', function (event) { event.preventDefault(); setOpen(!item.classList.contains('is-open')); });
    categories.forEach(function (category) {
      ['mouseenter', 'focus'].forEach(function (type) { category.addEventListener(type, function () { activate(category.dataset.productCategory); }); });
      category.addEventListener('click', function () { activate(category.dataset.productCategory); });
    });
    item.addEventListener('mouseenter', function () { clearTimeout(closeTimer); setOpen(true); });
    item.addEventListener('mouseleave', function () { closeTimer = setTimeout(function () { setOpen(false); }, 130); });
    document.addEventListener('click', function (event) { if (!item.contains(event.target)) setOpen(false); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { setOpen(false); trigger.focus(); } });
    document.addEventListener('novaiq-mega-open', function (event) { if (event.detail !== 'product-engineering') setOpen(false); });
    menu.addEventListener('keydown', function (event) { if (event.key === 'Escape') setOpen(false); });
  }

  function initDataAiMenu() {
    var item = document.querySelector('.data-ai-nav');
    if (!item) return;
    var trigger = item.querySelector('#data-ai-trigger');
    var categories = item.querySelectorAll('[data-data-ai-category]');
    var panels = item.querySelectorAll('[data-data-ai-panel]');
    var timer;
    function open(state) { item.classList.toggle('is-open', state); trigger.setAttribute('aria-expanded', String(state)); if (state) document.dispatchEvent(new CustomEvent('novaiq-mega-open', { detail: 'data-ai' })); }
    function activate(name) { categories.forEach(function (node) { var active = node.dataset.dataAiCategory === name; node.classList.toggle('is-active', active); node.setAttribute('aria-selected', String(active)); }); panels.forEach(function (panel) { panel.classList.toggle('is-active', panel.dataset.dataAiPanel === name); }); }
    trigger.addEventListener('click', function (event) { event.preventDefault(); open(!item.classList.contains('is-open')); });
    categories.forEach(function (node) { ['mouseenter', 'focus'].forEach(function (type) { node.addEventListener(type, function () { activate(node.dataset.dataAiCategory); }); }); node.addEventListener('click', function () { activate(node.dataset.dataAiCategory); }); });
    item.addEventListener('mouseenter', function () { clearTimeout(timer); open(true); });
    item.addEventListener('mouseleave', function () { timer = setTimeout(function () { open(false); }, 130); });
    document.addEventListener('click', function (event) { if (!item.contains(event.target)) open(false); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { open(false); trigger.focus(); } });
    document.addEventListener('novaiq-mega-open', function (event) { if (event.detail !== 'data-ai') open(false); });
  }

  function initEnterprisePracticesMenu() {
    var item = document.querySelector('.enterprise-practices-nav');
    if (!item) return;
    var trigger = item.querySelector('#enterprise-practices-trigger');
    var categories = item.querySelectorAll('[data-practices-category]');
    var panels = item.querySelectorAll('[data-practices-panel]');
    var timer;
    function open(state) { item.classList.toggle('is-open', state); trigger.setAttribute('aria-expanded', String(state)); if (state) document.dispatchEvent(new CustomEvent('novaiq-mega-open', { detail: 'enterprise-practices' })); }
    function activate(name) { categories.forEach(function (node) { var active = node.dataset.practicesCategory === name; node.classList.toggle('is-active', active); node.setAttribute('aria-selected', String(active)); }); panels.forEach(function (node) { node.classList.toggle('is-active', node.dataset.practicesPanel === name); }); }
    trigger.addEventListener('click', function (event) { event.preventDefault(); open(!item.classList.contains('is-open')); });
    categories.forEach(function (node) { ['mouseenter', 'focus'].forEach(function (type) { node.addEventListener(type, function () { activate(node.dataset.practicesCategory); }); }); node.addEventListener('click', function () { activate(node.dataset.practicesCategory); }); });
    item.addEventListener('mouseenter', function () { clearTimeout(timer); open(true); }); item.addEventListener('mouseleave', function () { timer = setTimeout(function () { open(false); }, 130); });
    document.addEventListener('click', function (event) { if (!item.contains(event.target)) open(false); }); document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { open(false); trigger.focus(); } }); document.addEventListener('novaiq-mega-open', function (event) { if (event.detail !== 'enterprise-practices') open(false); });
  }

  function initContactForm() {
    var form = document.querySelector('.contact-form');
    if (!form) return;
    var status = form.querySelector('.contact-form__status');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var valid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        var fieldValid = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
        if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) fieldValid = false;
        if (field.name === 'phone' && field.value && !/^[+()\-\s0-9]{7,}$/.test(field.value)) fieldValid = false;
        field.classList.toggle('is-invalid', !fieldValid); valid = valid && fieldValid;
      });
      if (!valid) { status.textContent = 'Please complete the highlighted fields.'; return; }
      // Connect the future contact API endpoint here.
      form.querySelector('button[type="submit"]').disabled = true;
      status.textContent = 'Thank you — your inquiry is ready for our team.';
      form.reset();
    });
  }

  function initIndustriesMenu() {
    var item = document.querySelector('.industries-nav');
    if (!item) return;
    var legacyIndustriesRail = item.querySelector('.industries-menu__rail');
    if (legacyIndustriesRail) legacyIndustriesRail.remove();
    item.querySelector('.industries-menu__content').innerHTML = '<div class="industries-menu__grid"><article class="industries-menu__tile"><div class="industries-menu__placeholder" aria-hidden="true">▧<span>HRTech Visual</span></div><div><h3>HRTech</h3><p>Empowering workforce transformation through intelligent HR platforms and connected employee experiences.</p></div></article><article class="industries-menu__tile"><div class="industries-menu__placeholder" aria-hidden="true">▧<span>FinTech Visual</span></div><div><h3>FinTech</h3><p>Building secure, agile financial systems designed for scalability, automation, and trusted decision-making.</p></div></article><article class="industries-menu__tile"><div class="industries-menu__placeholder" aria-hidden="true">▧<span>RetailTech Visual</span></div><div><h3>RetailTech</h3><p>Driving retail growth through customer-focused technology, forecasting, and intelligent operations.</p></div></article><article class="industries-menu__tile"><div class="industries-menu__placeholder" aria-hidden="true">▧<span>InsurTech Visual</span></div><div><h3>InsurTech</h3><p>Modernizing insurance workflows with agile technology for risk assessment, policy management, and claims.</p></div></article><article class="industries-menu__tile"><div class="industries-menu__placeholder" aria-hidden="true">▧<span>CleanTech Visual</span></div><div><h3>CleanTech</h3><p>Advancing sustainability through intelligent software for energy, emissions, and operational optimization.</p></div></article><article class="industries-menu__tile"><div class="industries-menu__placeholder" aria-hidden="true">▧<span>Manufacturing Visual</span></div><div><h3>Manufacturing</h3><p>Improving production workflows with intelligent systems that increase quality, efficiency, and visibility.</p></div></article></div>';
    var simpleTrigger = item.querySelector('#industries-trigger'), simpleTimer;
    function simpleOpen(state) { item.classList.toggle('is-open', state); simpleTrigger.setAttribute('aria-expanded', String(state)); if (state) document.dispatchEvent(new CustomEvent('novaiq-mega-open', { detail: 'industries' })); }
    simpleTrigger.addEventListener('click', function (event) { event.preventDefault(); simpleOpen(!item.classList.contains('is-open')); });
    item.addEventListener('mouseenter', function () { clearTimeout(simpleTimer); simpleOpen(true); }); item.addEventListener('mouseleave', function () { simpleTimer = setTimeout(function () { simpleOpen(false); }, 130); });
    document.addEventListener('click', function (event) { if (!item.contains(event.target)) simpleOpen(false); }); document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { simpleOpen(false); simpleTrigger.focus(); } }); document.addEventListener('novaiq-mega-open', function (event) { if (event.detail !== 'industries') simpleOpen(false); });
    return;
    var trigger = item.querySelector('#industries-trigger'), categories = item.querySelectorAll('[data-industry]'), image = item.querySelector('[data-industry-image]'), title = item.querySelector('[data-industry-title]'), description = item.querySelector('[data-industry-description]'), links = item.querySelector('[data-industry-links]'), cta = item.querySelector('[data-industry-cta]'), copy = item.querySelector('.industries-menu__copy'), timer;
    var data = { hrtech:['HRTech','Build intelligent workforce systems that improve hiring, employee experience, skills visibility, and operational decision-making.','assets/images/ai/ai-dashboard.png',['Workforce Intelligence','Talent Analytics','Employee Experience Platforms']], fintech:['FinTech','Build trusted financial intelligence for risk, fraud, and compliance operations.','assets/images/capabilities/predectiveriskmodeling.png',['Risk Intelligence','Fraud Detection','Compliance Automation']], retail:['RetailTech','Connect demand, customer, and inventory intelligence across retail operations.','assets/images/capabilities/adaptivedemand.png',['Demand Forecasting','Personalization','Inventory Intelligence']], insur:['InsurTech','Modernize insurance decisions with governed risk and policy intelligence.','assets/images/capabilities/realtimecompilance.png',['Claims Automation','Risk Modeling','Policy Intelligence']], clean:['CleanTech','Use connected intelligence to improve energy and sustainability outcomes.','assets/images/ai/data-streams.png',['Energy Analytics','Sustainability Intelligence','Operational Optimization']], manufacturing:['Manufacturing','Make production systems more resilient, visible, and predictive.','assets/images/ai/automation-network.png',['Predictive Maintenance','Production Intelligence','Quality Monitoring']] };
    function open(state) { item.classList.toggle('is-open', state); trigger.setAttribute('aria-expanded', String(state)); if(state) document.dispatchEvent(new CustomEvent('novaiq-mega-open',{detail:'industries'})); }
    function activate(key) { var info=data[key]; categories.forEach(function(n){n.classList.toggle('is-active',n.dataset.industry===key);}); copy.classList.add('is-updating'); setTimeout(function(){image.src=info[2]; title.textContent=info[0]; description.textContent=info[1]; links.innerHTML=info[3].map(function(label){return '<a href="#">'+label+'</a>';}).join(''); cta.innerHTML='Explore '+info[0]+' <span>→</span>'; copy.classList.remove('is-updating');},90); }
    trigger.addEventListener('click',function(e){e.preventDefault();open(!item.classList.contains('is-open'));}); categories.forEach(function(n){['mouseenter','focus'].forEach(function(t){n.addEventListener(t,function(){activate(n.dataset.industry);});});n.addEventListener('click',function(){activate(n.dataset.industry);});}); item.addEventListener('mouseenter',function(){clearTimeout(timer);open(true);});item.addEventListener('mouseleave',function(){timer=setTimeout(function(){open(false);},130);});document.addEventListener('click',function(e){if(!item.contains(e.target))open(false);});document.addEventListener('keydown',function(e){if(e.key==='Escape'){open(false);trigger.focus();}});document.addEventListener('novaiq-mega-open',function(e){if(e.detail!=='industries')open(false);});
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
    initCapabilityCarousel();
    initMegaMenuTabs();
    initProductEngineeringMenu();
    initDataAiMenu();
    initEnterprisePracticesMenu();
    initContactForm();
    initIndustriesMenu();
    initEnterpriseAiSelector();
    initDropdownNavigation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
