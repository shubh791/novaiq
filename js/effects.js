/*!
 * Neuron Technologies — effects.js
 * Vanilla JS only. A second, independent IIFE from main.js: everything here
 * is a higher-risk, higher-volume layer of mouse/scroll-driven futuristic
 * effects (custom cursor, magnetic buttons, 3D tilt, scroll parallax, glitch
 * text). Kept in its own file so it can be disabled by removing one
 * <script> tag without touching the stable nav/reveal/assistant logic in
 * main.js.
 *
 * Every mouse-driven effect here is gated behind BOTH a fine-pointer/hover-
 * capable check AND prefers-reduced-motion — on touch devices or with
 * reduced motion requested, none of these listeners are ever attached and
 * the page behaves exactly as it does with this file removed.
 */
(function () {
  'use strict';

  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersReducedMotion = reduceMotionQuery.matches;
  var supportsPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var effectsEnabled = supportsPointer && !prefersReducedMotion;

  /* ---------------------------------------------------------------------
     Custom cursor
     A glowing dot (instant) + trailing ring (eased) replace the system
     cursor. Grows on links/buttons, hides its ring over text inputs so the
     native caret stays usable.
  --------------------------------------------------------------------- */
  function initCursor() {
    if (!effectsEnabled) return;

    var cursor = document.querySelector('.cursor');
    var dot = document.querySelector('.cursor__dot');
    var ring = document.querySelector('.cursor__ring');
    if (!cursor || !dot || !ring) return;

    document.documentElement.classList.add('has-custom-cursor');

    var mouseX = -100;
    var mouseY = -100;
    var ringX = -100;
    var ringY = -100;
    var ticking = false;

    function render() {
      dot.style.setProperty('--dot-x', mouseX + 'px');
      dot.style.setProperty('--dot-y', mouseY + 'px');

      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.setProperty('--ring-x', ringX + 'px');
      ring.style.setProperty('--ring-y', ringY + 'px');

      ticking = false;
    }

    window.addEventListener('mousemove', function (event) {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!ticking) {
        window.requestAnimationFrame(render);
        ticking = true;
      }
    });

    var interactiveSelector = 'a, button, .btn, [data-cursor-hover]';

    document.addEventListener('pointerover', function (event) {
      if (!event.target.closest) return;
      if (event.target.closest(interactiveSelector)) {
        cursor.classList.add('cursor--active');
      }
      if (event.target.closest('input, textarea, select')) {
        cursor.classList.add('cursor--text');
      }
    });

    document.addEventListener('pointerout', function (event) {
      if (!event.target.closest) return;
      var interactive = event.target.closest(interactiveSelector);
      var nextTarget = event.relatedTarget;
      if (interactive && !(nextTarget && interactive.contains(nextTarget))) {
        cursor.classList.remove('cursor--active');
      }
      if (event.target.closest('input, textarea, select')) {
        cursor.classList.remove('cursor--text');
      }
    });
  }

  /* ---------------------------------------------------------------------
     Magnetic buttons
     Each `.magnetic` wrapper pulls toward a nearby cursor and snaps back
     via CSS transition once the pointer leaves range. The transform is
     written on the wrapper only — never on the `.btn` inside it — so the
     button's own :hover lift (translateY) is never overwritten.
  --------------------------------------------------------------------- */
  function initMagnetic() {
    if (!effectsEnabled) return;

    var wrapperEls = document.querySelectorAll('.magnetic');
    if (!wrapperEls.length) return;

    var wrappers = Array.prototype.map.call(wrapperEls, function (el) {
      return { el: el, compact: el.classList.contains('magnetic--compact') };
    });

    var ticking = false;
    var lastX = 0;
    var lastY = 0;

    function update() {
      wrappers.forEach(function (item) {
        var rect = item.el.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = lastX - cx;
        var dy = lastY - cy;
        var dist = Math.hypot(dx, dy);

        var maxDistance = item.compact ? 60 : 90;
        var pullFactor = item.compact ? 0.2 : 0.3;
        var cap = item.compact ? 6 : 12;

        if (dist < maxDistance) {
          var pull = 1 - dist / maxDistance;
          var tx = Math.max(-cap, Math.min(cap, dx * pullFactor * pull));
          var ty = Math.max(-cap, Math.min(cap, dy * pullFactor * pull));
          item.el.classList.add('is-tracking');
          item.el.style.setProperty('--magnet-x', tx + 'px');
          item.el.style.setProperty('--magnet-y', ty + 'px');
        } else if (item.el.classList.contains('is-tracking')) {
          item.el.classList.remove('is-tracking');
          item.el.style.setProperty('--magnet-x', '0px');
          item.el.style.setProperty('--magnet-y', '0px');
        }
      });
      ticking = false;
    }

    window.addEventListener('mousemove', function (event) {
      lastX = event.clientX;
      lastY = event.clientY;
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    });
  }

  /* ---------------------------------------------------------------------
     3D tilt
     Each [data-tilt] wrapper rotates toward the cursor while the pointer is
     over it, easing back to flat on mouseleave via CSS transition. Per-
     element listeners (consistent with main.js's button-ripple pattern) —
     there are only a handful of these on the page.
  --------------------------------------------------------------------- */
  function initTilt() {
    if (!effectsEnabled) return;

    var maxTilt = 6;
    var targets = document.querySelectorAll('[data-tilt]');

    targets.forEach(function (el) {
      var ticking = false;
      var px = 0.5;
      var py = 0.5;

      function render() {
        var rotateY = (px - 0.5) * maxTilt;
        var rotateX = -(py - 0.5) * maxTilt;
        el.style.setProperty('--tilt-x', rotateX + 'deg');
        el.style.setProperty('--tilt-y', rotateY + 'deg');
        ticking = false;
      }

      el.addEventListener('mousemove', function (event) {
        var rect = el.getBoundingClientRect();
        px = (event.clientX - rect.left) / rect.width;
        py = (event.clientY - rect.top) / rect.height;
        if (!ticking) {
          window.requestAnimationFrame(render);
          ticking = true;
        }
      });

      el.addEventListener('mouseleave', function () {
        el.style.setProperty('--tilt-x', '0deg');
        el.style.setProperty('--tilt-y', '0deg');
      });
    });
  }

  /* ---------------------------------------------------------------------
     Scroll parallax
     Subtle depth on the hero visual and the decorative ambient glows —
     only ever wired up (see index.html) to elements free of any competing
     transform, so this is always additive.
  --------------------------------------------------------------------- */
  function initParallax() {
    if (prefersReducedMotion) return;

    var targets = document.querySelectorAll('[data-parallax]');
    if (!targets.length) return;

    var ticking = false;

    function update() {
      var viewportCenter = window.innerHeight / 2;
      targets.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        var elCenter = rect.top + rect.height / 2;
        var distance = (viewportCenter - elCenter) / window.innerHeight;
        var offset = Math.max(-24, Math.min(24, distance * 48));
        el.style.setProperty('--parallax-y', offset + 'px');
      });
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
     Glitch text
     Populates data-text from each element's own live text content, so the
     RGB-split effect (see effects.css) can never drift out of sync with
     hand-edited copy. Runs regardless of reduced-motion/pointer support —
     the hover/focus animation itself is what's gated, in CSS.
  --------------------------------------------------------------------- */
  function initGlitchText() {
    document.querySelectorAll('.glitch-text').forEach(function (el) {
      el.setAttribute('data-text', el.textContent);
    });
  }

  function init() {
    initCursor();
    initMagnetic();
    initTilt();
    initParallax();
    initGlitchText();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
