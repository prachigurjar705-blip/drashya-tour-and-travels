/* ==========================================================================
   Drashya Motion Choreography (GSAP 3 + ScrollTrigger + Lenis)
   Accessible, GPU-composited, reduced-motion aware scroll & entrance effects
   ========================================================================== */

(function (global) {
  'use strict';

  var lenisInstance = null;
  var initialized = false;

  function prefersReducedMotion() {
    return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* Fallback transparent scroll handler if GSAP fails or reduced motion is active */
  function setupNativeScrollFallback() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    var onScroll = function () {
      if (global.scrollY > 40) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };

    global.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initSmoothScroll() {
    if (prefersReducedMotion() || typeof global.Lenis === 'undefined' || typeof global.gsap === 'undefined') {
      return;
    }

    try {
      lenisInstance = new global.Lenis({
        duration: 1.15,
        easing: function (t) {
          return Math.min(1, 1.001 - Math.pow(2, -10 * t));
        },
        smoothWheel: true
      });

      lenisInstance.on('scroll', global.ScrollTrigger.update);

      global.gsap.ticker.add(function (time) {
        lenisInstance.raf(time * 1000);
      });
      global.gsap.ticker.lagSmoothing(0);
    } catch (err) {
      lenisInstance = null;
    }
  }

  function initHeaderScrollTrigger() {
    var header = document.querySelector('.site-header');
    if (!header || typeof global.ScrollTrigger === 'undefined') {
      setupNativeScrollFallback();
      return;
    }

    global.ScrollTrigger.create({
      start: 40,
      end: 999999,
      onEnter: function () {
        header.classList.add('is-scrolled');
      },
      onLeaveBack: function () {
        header.classList.remove('is-scrolled');
      }
    });
  }

  function initHeroTimeline() {
    var hero = document.querySelector('.hero');
    if (!hero || typeof global.gsap === 'undefined') return;

    var lines = hero.querySelectorAll('.hero__line-inner');
    var subcopy = hero.querySelector('.hero__subcopy');
    var searchBar = hero.querySelector('.glass-search');
    var metaStrip = hero.querySelector('.hero__meta-strip');
    var backdropImg = hero.querySelector('.hero__media img');

    var tl = global.gsap.timeline({ defaults: { ease: 'power3.out' } });

    if (lines.length) {
      global.gsap.set(lines, { yPercent: 110, opacity: 0 });
      tl.to(lines, {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.14
      });
    }

    if (subcopy) {
      global.gsap.set(subcopy, { y: 20, opacity: 0 });
      tl.to(subcopy, { y: 0, opacity: 1, duration: 0.65 }, '-=0.45');
    }

    if (searchBar) {
      global.gsap.set(searchBar, { scale: 0.96, y: 24, opacity: 0 });
      tl.to(searchBar, { scale: 1, y: 0, opacity: 1, duration: 0.72 }, '-=0.4');
    }

    if (metaStrip) {
      global.gsap.set(metaStrip, { opacity: 0, y: 12 });
      tl.to(metaStrip, { opacity: 1, y: 0, duration: 0.5 }, '-=0.35');
    }

    if (backdropImg && typeof global.ScrollTrigger !== 'undefined') {
      global.gsap.to(backdropImg, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
  }

  function initClipReveals() {
    var frames = document.querySelectorAll('.reveal-frame');
    if (!frames.length || typeof global.gsap === 'undefined' || typeof global.ScrollTrigger === 'undefined') {
      return;
    }

    frames.forEach(function (frame) {
      if (frame.dataset.clipAnimated === 'true') return;
      frame.dataset.clipAnimated = 'true';

      var img = frame.querySelector('img');
      global.gsap.set(frame, { clipPath: 'inset(100% 0% 0% 0%)' });
      if (img) {
        global.gsap.set(img, { scale: 1.12 });
      }

      var tl = global.gsap.timeline({
        scrollTrigger: {
          trigger: frame,
          start: 'top 84%',
          once: true
        }
      });

      tl.to(frame, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.05,
        ease: 'power3.out'
      });

      if (img) {
        tl.to(
          img,
          {
            scale: 1,
            duration: 1.25,
            ease: 'power2.out'
          },
          0
        );
      }
    });
  }

  function initBatchCards(scopeSelector) {
    if (typeof global.gsap === 'undefined' || typeof global.ScrollTrigger === 'undefined') return;

    var selector = scopeSelector || '.reveal-card';
    var cards = Array.prototype.slice.call(document.querySelectorAll(selector)).filter(function (el) {
      return el.dataset.batchAnimated !== 'true';
    });

    if (!cards.length) return;

    cards.forEach(function (card) {
      card.dataset.batchAnimated = 'true';
    });

    global.gsap.set(cards, { opacity: 0, y: 28 });

    global.ScrollTrigger.batch(cards, {
      start: 'top 88%',
      once: true,
      onEnter: function (batch) {
        global.gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }
    });
  }

  function initChroniclesPin() {
    var section = document.querySelector('#chronicles');
    var track = document.querySelector('#chronicles-track');
    var viewport = document.querySelector('.chronicles__viewport');

    if (!section || !track || !viewport || typeof global.gsap === 'undefined' || typeof global.ScrollTrigger === 'undefined') {
      return;
    }

    var mm = global.gsap.matchMedia();

    mm.add('(min-width: 768px)', function () {
      var getScrollDistance = function () {
        return Math.max(0, track.scrollWidth - viewport.clientWidth);
      };

      if (getScrollDistance() <= 0) return;

      var tween = global.gsap.to(track, {
        x: function () {
          return -getScrollDistance();
        },
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: function () {
            return '+=' + (getScrollDistance() + 180);
          },
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      return function () {
        tween.kill();
        global.gsap.set(track, { clearProps: 'transform' });
      };
    });
  }

  function initCounters() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length || typeof global.gsap === 'undefined' || typeof global.ScrollTrigger === 'undefined') {
      return;
    }

    counters.forEach(function (el) {
      if (el.dataset.counterAnimated === 'true') return;
      el.dataset.counterAnimated = 'true';

      var target = parseFloat(el.dataset.counter || '0');
      var decimals = parseInt(el.dataset.decimals || '0', 10);
      var suffix = el.dataset.suffix || '';
      var obj = { value: 0 };

      global.gsap.to(obj, {
        value: target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        },
        onUpdate: function () {
          var formatted = decimals > 0
            ? obj.value.toFixed(decimals)
            : Math.round(obj.value).toLocaleString('en-IN');
          el.textContent = formatted + suffix;
        }
      });
    });
  }

  function init() {
    if (initialized) {
      refresh();
      return;
    }
    initialized = true;

    setupNativeScrollFallback();

    if (prefersReducedMotion() || typeof global.gsap === 'undefined') {
      return;
    }

    if (typeof global.ScrollTrigger !== 'undefined') {
      global.gsap.registerPlugin(global.ScrollTrigger);
    }

    initSmoothScroll();
    initHeaderScrollTrigger();
    initHeroTimeline();
    initClipReveals();
    initBatchCards();
    initChroniclesPin();
    initCounters();

    if (typeof global.ScrollTrigger !== 'undefined') {
      global.ScrollTrigger.refresh();
    }
  }

  function refreshDynamicReveals() {
    if (!initialized || prefersReducedMotion() || typeof global.gsap === 'undefined' || typeof global.ScrollTrigger === 'undefined') {
      return;
    }
    initBatchCards('#catalog-grid .reveal-card');
    global.ScrollTrigger.refresh();
  }

  function refresh() {
    if (typeof global.ScrollTrigger !== 'undefined') {
      global.ScrollTrigger.refresh();
    }
  }

  global.DrashyaAnimations = {
    init: init,
    refresh: refresh,
    refreshDynamicReveals: refreshDynamicReveals,
    getLenis: function () {
      return lenisInstance;
    }
  };
})(window);
