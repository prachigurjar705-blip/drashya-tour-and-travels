/* ==========================================================================
   Drashya Core Application Controller
   Shared chrome, navigation, catalog filters, trip estimator, modals & forms
   ========================================================================== */

(function (global) {
  'use strict';

  var DATA = global.DRASHYA_DATA;
  var FALLBACK_SVG =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="none"><rect width="800" height="500" fill="none"/></svg>'
    );

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderIcons() {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  function showToast(message) {
    var toast = document.getElementById('drashya-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'drashya-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    toast.innerHTML =
      '<i data-lucide="sparkles" aria-hidden="true"></i><span>' + escapeHTML(message) + '</span>';
    renderIcons();

    toast.classList.add('is-visible');
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3600);
  }

  /* Captures external image load failures across every page cleanly */
  function setupImageFallbackHandler() {
    document.addEventListener(
      'error',
      function (event) {
        var target = event.target;
        if (!target || target.tagName !== 'IMG' || target.dataset.fallbackApplied === 'true') {
          return;
        }
        target.dataset.fallbackApplied = 'true';
        var frame = target.closest('.media-frame');
        if (frame) {
          frame.classList.add('is-image-fallback');
          if (!frame.dataset.fallbackLabel) {
            frame.dataset.fallbackLabel = target.alt || 'Drashya Curated Vista';
          }
        }
        target.src = FALLBACK_SVG;
      },
      true
    );
  }

  /* ------------------------------------------------------------------------
     Shared Navigation, Active Link Highlighting & Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var currentFile = (global.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var allNavLinks = document.querySelectorAll('.site-nav__link, .mobile-drawer__link');

    allNavLinks.forEach(function (link) {
      var href = (link.getAttribute('href') || '').toLowerCase();
      var matches = href === currentFile || (currentFile === '' && href === 'index.html');
      if (matches) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });

    var toggleBtn = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var closeBtn = document.getElementById('drawer-close');

    if (!toggleBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-drawer-open');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-drawer-open');
      toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        document.body.classList.remove('is-drawer-open');
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Shared Footer Newsletter Validation
     ------------------------------------------------------------------------ */
  function initFooterNewsletter() {
    var form = document.getElementById('footer-newsletter-form');
    if (!form) return;

    var input = form.querySelector('input[type="email"]');
    var status = document.getElementById('newsletter-status');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var value = (input.value || '').trim();

      if (!emailPattern.test(value)) {
        input.setAttribute('aria-invalid', 'true');
        if (status) {
          status.textContent = 'Please enter a valid email address.';
          status.className = 'newsletter-form__status is-error';
        }
        input.focus();
        return;
      }

      input.removeAttribute('aria-invalid');
      if (status) {
        status.textContent = 'Welcome to the Drashya dispatch — your field notes are confirmed.';
        status.className = 'newsletter-form__status is-success';
      }
      input.value = '';
      showToast('Subscribed to Drashya seasonal dispatches.');
    });
  }

  /* ------------------------------------------------------------------------
     Shared Modal Helpers
     ------------------------------------------------------------------------ */
  function setupModalDismiss(modalEl) {
    if (!modalEl) return;

    modalEl.addEventListener('click', function (event) {
      if (event.target === modalEl || event.target.closest('[data-modal-close]')) {
        closeModal(modalEl);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modalEl.classList.contains('is-open')) {
        closeModal(modalEl);
      }
    });
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl._lastFocused = document.activeElement;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-modal-open');
    var closeBtn = modalEl.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-modal-open');
    if (modalEl._lastFocused && typeof modalEl._lastFocused.focus === 'function') {
      modalEl._lastFocused.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Shared Package Card Renderer
     ------------------------------------------------------------------------ */
  function createPackageCardHTML(pkg) {
    return (
      '<article class="package-card reveal-card">' +
      '  <a href="package.html?id=' + encodeURIComponent(pkg.id) + '" class="media-frame package-card__media" data-fallback-label="' + escapeHTML(pkg.title) + '">' +
      '    <img src="' + escapeHTML(pkg.heroImage) + '" alt="' + escapeHTML(pkg.title) + '" loading="lazy">' +
      '    <div class="package-card__overlay-top">' +
      '      <span class="badge badge--frosted">' + escapeHTML(pkg.duration) + '</span>' +
      '      <span class="badge badge--frosted">' + escapeHTML(pkg.badge) + '</span>' +
      '    </div>' +
      '  </a>' +
      '  <div class="package-card__body">' +
      '    <div class="package-card__meta-row">' +
      '      <span class="package-card__location"><i data-lucide="map-pin" aria-hidden="true"></i>' + escapeHTML(pkg.location) + '</span>' +
      '      <span class="package-card__rating tabular-nums"><i data-lucide="star" aria-hidden="true"></i>' + pkg.rating.toFixed(2) + '</span>' +
      '    </div>' +
      '    <h3 class="package-card__title">' +
      '      <a href="package.html?id=' + encodeURIComponent(pkg.id) + '">' + escapeHTML(pkg.title) + '</a>' +
      '    </h3>' +
      '    <p class="package-card__summary">' + escapeHTML(pkg.overview) + '</p>' +
      '    <div class="package-card__footer">' +
      '      <div>' +
      '        <span class="package-card__price-label">Starting from</span>' +
      '        <span class="package-card__price tabular-nums">' + DATA.formatINR(pkg.priceINR) + '</span>' +
      '      </div>' +
      '      <a class="btn btn--outline btn--sm" href="package.html?id=' + encodeURIComponent(pkg.id) + '">' +
      '        View Journey <i data-lucide="arrow-right" aria-hidden="true"></i>' +
      '      </a>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------------
     Page 1: Landing Page (index.html)
     ------------------------------------------------------------------------ */
  function initHomePage() {
    var bentoGrid = document.getElementById('bento-grid');
    if (bentoGrid) {
      var bentoIds = [
        'ladakh-high-altitude-passes',
        'udaipur-palaces-pichola',
        'kyoto-cedar-shrines',
        'kerala-backwaters-slow-living',
        'swiss-alps-zermatt-ridges',
        'amalfi-cliffside-villages'
      ];
      var layoutClasses = [
        'bento-card--tall',
        'bento-card--wide',
        'bento-card--wide',
        'bento-card--third',
        'bento-card--third',
        'bento-card--third'
      ];

      bentoGrid.innerHTML = bentoIds
        .map(function (id, index) {
          var pkg = DATA.packages.find(function (item) { return item.id === id; });
          if (!pkg) return '';
          return (
            '<a href="package.html?id=' + encodeURIComponent(pkg.id) + '" class="bento-card reveal-card ' + layoutClasses[index] + '">' +
            '  <div class="media-frame bento-card__media" data-fallback-label="' + escapeHTML(pkg.title) + '">' +
            '    <img src="' + escapeHTML(pkg.heroImage) + '" alt="' + escapeHTML(pkg.title) + '" loading="lazy">' +
            '  </div>' +
            '  <div class="bento-card__scrim" aria-hidden="true"></div>' +
            '  <div class="bento-card__top">' +
            '    <span class="badge badge--frosted tabular-nums">' + escapeHTML(pkg.duration) + ' &bull; ' + DATA.formatINR(pkg.priceINR) + '</span>' +
            '    <span class="bento-card__arrow" aria-hidden="true"><i data-lucide="arrow-up-right"></i></span>' +
            '  </div>' +
            '  <div class="bento-card__content">' +
            '    <p class="bento-card__location">' + escapeHTML(pkg.location) + '</p>' +
            '    <h3 class="bento-card__title">' + escapeHTML(pkg.title) + '</h3>' +
            '  </div>' +
            '</a>'
          );
        })
        .join('');
    }

    var chroniclesTrack = document.getElementById('chronicles-track');
    if (chroniclesTrack) {
      chroniclesTrack.innerHTML = DATA.chronicles
        .map(function (entry) {
          return (
            '<article class="chronicle-card">' +
            '  <div class="media-frame chronicle-card__media" data-fallback-label="' + escapeHTML(entry.title) + '">' +
            '    <span class="chronicle-card__num tabular-nums">' + escapeHTML(entry.num) + '</span>' +
            '    <img src="' + escapeHTML(entry.image) + '" alt="' + escapeHTML(entry.title) + '" loading="lazy">' +
            '  </div>' +
            '  <span class="chronicle-card__meta">' + escapeHTML(entry.location) + '</span>' +
            '  <h3 class="chronicle-card__title">' + escapeHTML(entry.title) + '</h3>' +
            '  <p class="chronicle-card__desc">' + escapeHTML(entry.description) + '</p>' +
            '</article>'
          );
        })
        .join('');
    }

    var featuredGrid = document.getElementById('featured-packages-grid');
    if (featuredGrid) {
      var featuredPackages = DATA.packages.filter(function (pkg) { return pkg.featured; }).slice(0, 6);
      featuredGrid.innerHTML = featuredPackages.map(createPackageCardHTML).join('');
    }

    var testimonialsGrid = document.getElementById('testimonials-grid');
    if (testimonialsGrid) {
      testimonialsGrid.innerHTML = DATA.testimonials
        .map(function (item) {
          return (
            '<blockquote class="testimonial-card reveal-card">' +
            '  <p class="testimonial-card__quote">' + escapeHTML(item.quote) + '</p>' +
            '  <footer class="testimonial-card__author">' +
            '    <div>' +
            '      <strong class="testimonial-card__name">' + escapeHTML(item.name) + '</strong>' +
            '      <span class="testimonial-card__route">' + escapeHTML(item.route) + '</span>' +
            '    </div>' +
            '    <span class="badge badge--teal">Verified Journey</span>' +
            '  </footer>' +
            '</blockquote>'
          );
        })
        .join('');
    }

    var heroSearchForm = document.getElementById('hero-search-form');
    if (heroSearchForm) {
      heroSearchForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var params = new URLSearchParams();
        var q = (heroSearchForm.querySelector('[name="q"]').value || '').trim();
        var category = heroSearchForm.querySelector('[name="category"]').value;
        var month = heroSearchForm.querySelector('[name="month"]').value;

        if (q) params.set('q', q);
        if (category && category !== 'All') params.set('category', category);
        if (month && month !== 'All') params.set('month', month);

        var qs = params.toString();
        global.location.href = 'destinations.html' + (qs ? '?' + qs : '');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Page 2: Destinations Catalog (destinations.html)
     ------------------------------------------------------------------------ */
  function initCatalogPage() {
    var catalogGrid = document.getElementById('catalog-grid');
    if (!catalogGrid) return;

    var pillsContainer = document.getElementById('category-pills');
    var searchInput = document.getElementById('catalog-search');
    var sortSelect = document.getElementById('catalog-sort');
    var resultCount = document.getElementById('catalog-count');
    var activeChipWrap = document.getElementById('active-filter-wrap');
    var emptyState = document.getElementById('catalog-empty');
    var resetEmptyBtn = document.getElementById('reset-filters-btn');

    var params = new URLSearchParams(global.location.search);
    var state = {
      category: params.get('category') || 'All',
      q: params.get('q') || '',
      month: params.get('month') || 'All',
      sort: params.get('sort') || 'featured'
    };

    if (searchInput) searchInput.value = state.q;
    if (sortSelect) sortSelect.value = state.sort;

    function syncPillsUI() {
      if (!pillsContainer) return;
      var pills = pillsContainer.querySelectorAll('.filter-pill');
      pills.forEach(function (pill) {
        var isMatch = pill.dataset.category === state.category;
        pill.classList.toggle('is-active', isMatch);
        pill.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });
    }

    function syncURLParams() {
      try {
        var next = new URLSearchParams();
        if (state.category && state.category !== 'All') next.set('category', state.category);
        if (state.q) next.set('q', state.q);
        if (state.month && state.month !== 'All') next.set('month', state.month);
        if (state.sort && state.sort !== 'featured') next.set('sort', state.sort);

        var query = next.toString();
        global.history.replaceState(null, '', 'destinations.html' + (query ? '?' + query : ''));
      } catch (err) {
        /* Safe no-op on restricted file:// histories */
      }
    }

    function filterAndRender() {
      var filtered = DATA.packages.filter(function (pkg) {
        var matchesCategory = true;
        if (state.category && state.category !== 'All') {
          if (state.category === 'International') {
            matchesCategory = pkg.region === 'International';
          } else {
            matchesCategory =
              pkg.category === state.category ||
              (Array.isArray(pkg.themes) && pkg.themes.indexOf(state.category) !== -1);
          }
        }

        var matchesMonth = true;
        if (state.month && state.month !== 'All') {
          matchesMonth = Array.isArray(pkg.bestQuarters) && pkg.bestQuarters.indexOf(state.month) !== -1;
        }

        var matchesQuery = true;
        if (state.q) {
          var needle = state.q.toLowerCase();
          var haystack = [pkg.title, pkg.location, pkg.region, pkg.category, pkg.overview]
            .concat(pkg.highlights || [])
            .join(' ')
            .toLowerCase();
          matchesQuery = haystack.indexOf(needle) !== -1;
        }

        return matchesCategory && matchesMonth && matchesQuery;
      });

      if (state.sort === 'price-asc') {
        filtered.sort(function (a, b) { return a.priceINR - b.priceINR; });
      } else if (state.sort === 'price-desc') {
        filtered.sort(function (a, b) { return b.priceINR - a.priceINR; });
      } else if (state.sort === 'duration-asc') {
        filtered.sort(function (a, b) { return a.durationDays - b.durationDays; });
      } else {
        filtered.sort(function (a, b) {
          return Number(b.featured) - Number(a.featured) || b.rating - a.rating;
        });
      }

      if (resultCount) {
        resultCount.textContent =
          'Showing ' + filtered.length + ' of ' + DATA.packages.length + ' curated journeys';
      }

      if (activeChipWrap) {
        var chips = [];
        if (state.category !== 'All') {
          chips.push('<span class="active-filter-chip">Theme: ' + escapeHTML(state.category) + '</span>');
        }
        if (state.month !== 'All') {
          chips.push('<span class="active-filter-chip">Season: ' + escapeHTML(state.month) + '</span>');
        }
        if (state.q) {
          chips.push('<span class="active-filter-chip">Search: “' + escapeHTML(state.q) + '”</span>');
        }
        if (chips.length) {
          chips.push('<button type="button" class="btn btn--outline btn--sm" id="inline-clear-filters">Clear All</button>');
        }
        activeChipWrap.innerHTML = chips.join(' ');
        var inlineClear = document.getElementById('inline-clear-filters');
        if (inlineClear) {
          inlineClear.addEventListener('click', resetAllFilters);
        }
      }

      if (!filtered.length) {
        catalogGrid.innerHTML = '';
        if (emptyState) emptyState.hidden = false;
      } else {
        if (emptyState) emptyState.hidden = true;
        catalogGrid.innerHTML = filtered.map(createPackageCardHTML).join('');
      }

      syncPillsUI();
      syncURLParams();
      renderIcons();

      if (global.DrashyaAnimations) {
        global.DrashyaAnimations.refreshDynamicReveals();
      }
    }

    function resetAllFilters() {
      state.category = 'All';
      state.q = '';
      state.month = 'All';
      state.sort = 'featured';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      filterAndRender();
    }

    if (pillsContainer) {
      pillsContainer.addEventListener('click', function (event) {
        var btn = event.target.closest('.filter-pill');
        if (!btn) return;
        state.category = btn.dataset.category || 'All';
        filterAndRender();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.q = searchInput.value.trim();
        filterAndRender();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        filterAndRender();
      });
    }

    if (resetEmptyBtn) {
      resetEmptyBtn.addEventListener('click', resetAllFilters);
    }

    filterAndRender();
  }

  /* ------------------------------------------------------------------------
     Page 3: Dynamic Package Detail Page (package.html)
     ------------------------------------------------------------------------ */
  function initPackagePage() {
    var root = document.getElementById('package-detail-root');
    if (!root) return;

    var params = new URLSearchParams(global.location.search);
    var requestedId = params.get('id');
    var pkg = DATA.packages.find(function (item) { return item.id === requestedId; });
    var fallbackNotice = document.getElementById('pkg-fallback-notice');

    if (!pkg) {
      pkg = DATA.packages[0];
      if (requestedId && fallbackNotice) {
        fallbackNotice.hidden = false;
      }
    }

    document.title = pkg.title + ' — Drashya';

    var elBadge = document.getElementById('pkg-badge');
    var elRegion = document.getElementById('pkg-region');
    var elTitle = document.getElementById('pkg-title');
    var elLocation = document.getElementById('pkg-location');
    var elDuration = document.getElementById('pkg-duration');
    var elRating = document.getElementById('pkg-rating');
    var elSeason = document.getElementById('pkg-season');
    var elGroup = document.getElementById('pkg-group');
    var elPace = document.getElementById('pkg-pace');
    var elOverview = document.getElementById('pkg-overview');
    var elHighlights = document.getElementById('pkg-highlights');
    var elItinerary = document.getElementById('pkg-itinerary');
    var elInclusions = document.getElementById('pkg-inclusions');
    var elExclusions = document.getElementById('pkg-exclusions');
    var elGalleryMain = document.getElementById('pkg-gallery-main');
    var elGalleryThumbs = document.getElementById('pkg-gallery-thumbs');

    if (elBadge) elBadge.textContent = pkg.badge;
    if (elRegion) elRegion.textContent = pkg.region + ' • ' + pkg.category;
    if (elTitle) elTitle.textContent = pkg.title;
    if (elLocation) elLocation.textContent = pkg.location;
    if (elDuration) elDuration.textContent = pkg.duration;
    if (elRating) elRating.textContent = pkg.rating.toFixed(2) + ' Guest Rating';
    if (elSeason) elSeason.textContent = pkg.bestSeason;
    if (elGroup) elGroup.textContent = pkg.maxGuests;
    if (elPace) elPace.textContent = pkg.pace;
    if (elOverview) elOverview.textContent = pkg.overview;

    if (elHighlights) {
      elHighlights.innerHTML = pkg.highlights
        .map(function (hl) {
          return '<li class="highlight-pill"><i data-lucide="check" aria-hidden="true"></i><span>' + escapeHTML(hl) + '</span></li>';
        })
        .join('');
    }

    if (elItinerary) {
      elItinerary.innerHTML = pkg.itinerary
        .map(function (stop, idx) {
          return (
            '<details class="accordion-item"' + (idx === 0 ? ' open' : '') + '>' +
            '  <summary class="accordion-trigger">' +
            '    <span class="accordion-trigger__title">' +
            '      <span class="accordion-trigger__day">' + escapeHTML(stop.day) + '</span>' +
            '      <span>' + escapeHTML(stop.title) + '</span>' +
            '    </span>' +
            '    <span class="accordion-trigger__icon" aria-hidden="true"><i data-lucide="chevron-down"></i></span>' +
            '  </summary>' +
            '  <div class="accordion-content"><p>' + escapeHTML(stop.summary) + '</p></div>' +
            '</details>'
          );
        })
        .join('');
    }

    var toggleAllBtn = document.getElementById('toggle-itinerary-btn');
    if (toggleAllBtn && elItinerary) {
      toggleAllBtn.addEventListener('click', function () {
        var items = elItinerary.querySelectorAll('details');
        var allOpen = Array.prototype.every.call(items, function (d) { return d.open; });
        items.forEach(function (d) { d.open = !allOpen; });
        toggleAllBtn.textContent = allOpen ? 'Expand All Days' : 'Collapse All Days';
      });
    }

    if (elInclusions) {
      elInclusions.innerHTML = pkg.inclusions
        .map(function (inc) {
          return '<li><i data-lucide="check-circle-2" aria-hidden="true"></i><span>' + escapeHTML(inc) + '</span></li>';
        })
        .join('');
    }

    if (elExclusions) {
      elExclusions.innerHTML = pkg.exclusions
        .map(function (exc) {
          return '<li><i data-lucide="minus-circle" aria-hidden="true"></i><span>' + escapeHTML(exc) + '</span></li>';
        })
        .join('');
    }

    /* Gallery & Lightbox Modal */
    var galleryImages = pkg.gallery && pkg.gallery.length ? pkg.gallery : [pkg.heroImage];
    var lightboxModal = document.getElementById('lightbox-modal');
    var lightboxImg = document.getElementById('lightbox-image');
    var lightboxCaption = document.getElementById('lightbox-caption-text');
    var lightboxCounter = document.getElementById('lightbox-counter');
    var activePhotoIndex = 0;

    function openLightboxAt(index) {
      if (!lightboxModal || !lightboxImg) return;
      activePhotoIndex = (index + galleryImages.length) % galleryImages.length;
      lightboxImg.src = galleryImages[activePhotoIndex];
      lightboxImg.alt = pkg.title + ' — Frame ' + (activePhotoIndex + 1);
      if (lightboxCaption) {
        lightboxCaption.textContent = pkg.title + ' • ' + pkg.location;
      }
      if (lightboxCounter) {
        lightboxCounter.textContent = (activePhotoIndex + 1) + ' / ' + galleryImages.length;
      }
      openModal(lightboxModal);
    }

    if (elGalleryMain) {
      elGalleryMain.innerHTML =
        '<img src="' + escapeHTML(galleryImages[0]) + '" alt="' + escapeHTML(pkg.title) + ' main view">' +
        '<span class="pkg-gallery__zoom-hint"><i data-lucide="maximize-2" aria-hidden="true"></i>View Gallery (' + galleryImages.length + ')</span>';
      elGalleryMain.addEventListener('click', function () {
        openLightboxAt(0);
      });
    }

    if (elGalleryThumbs) {
      var thumbSet = galleryImages.slice(1, 4);
      elGalleryThumbs.innerHTML = thumbSet
        .map(function (url, idx) {
          return (
            '<button type="button" class="media-frame pkg-gallery__thumb" data-gallery-idx="' + (idx + 1) + '" aria-label="Open gallery photo ' + (idx + 2) + '">' +
            '  <img src="' + escapeHTML(url) + '" alt="' + escapeHTML(pkg.title) + ' gallery view ' + (idx + 2) + '" loading="lazy">' +
            '</button>'
          );
        })
        .join('');

      elGalleryThumbs.querySelectorAll('[data-gallery-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openLightboxAt(parseInt(btn.dataset.galleryIdx, 10));
        });
      });
    }

    if (lightboxModal) {
      setupModalDismiss(lightboxModal);
      var prevBtn = document.getElementById('lightbox-prev');
      var nextBtn = document.getElementById('lightbox-next');
      if (prevBtn) prevBtn.addEventListener('click', function () { openLightboxAt(activePhotoIndex - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { openLightboxAt(activePhotoIndex + 1); });

      document.addEventListener('keydown', function (event) {
        if (!lightboxModal.classList.contains('is-open')) return;
        if (event.key === 'ArrowLeft') openLightboxAt(activePhotoIndex - 1);
        if (event.key === 'ArrowRight') openLightboxAt(activePhotoIndex + 1);
      });
    }

    /* Sticky Live Trip Cost Estimator */
    var dateInput = document.getElementById('est-date');
    var tierRadios = document.querySelectorAll('input[name="est-tier"]');
    var guestDec = document.getElementById('est-guest-dec');
    var guestInc = document.getElementById('est-guest-inc');
    var guestValEl = document.getElementById('est-guest-val');
    var baseDisplay = document.getElementById('est-base-display');
    var rateRow = document.getElementById('est-rate-row');
    var subtotalRow = document.getElementById('est-subtotal-row');
    var taxRow = document.getElementById('est-tax-row');
    var totalRow = document.getElementById('est-total-row');
    var requestBookingBtn = document.getElementById('request-booking-btn');
    var bookingModal = document.getElementById('booking-modal');

    var estimatorState = {
      guests: 2,
      multiplier: 1,
      tierLabel: 'Comfort'
    };

    if (dateInput) {
      var futureDate = new Date();
      var todayStr = futureDate.toISOString().split('T')[0];
      futureDate.setDate(futureDate.getDate() + 30);
      dateInput.min = todayStr;
      dateInput.value = futureDate.toISOString().split('T')[0];
    }

    function updateEstimator() {
      var perGuest = Math.round(pkg.priceINR * estimatorState.multiplier);
      var subtotal = perGuest * estimatorState.guests;
      var tax = Math.round(subtotal * 0.05);
      var grandTotal = subtotal + tax;

      if (baseDisplay) baseDisplay.textContent = DATA.formatINR(perGuest);
      if (guestValEl) guestValEl.textContent = String(estimatorState.guests);
      if (guestDec) guestDec.disabled = estimatorState.guests <= 1;
      if (guestInc) guestInc.disabled = estimatorState.guests >= 12;

      if (rateRow) {
        rateRow.textContent = DATA.formatINR(perGuest) + ' × ' + estimatorState.guests + (estimatorState.guests === 1 ? ' guest' : ' guests');
      }
      if (subtotalRow) subtotalRow.textContent = DATA.formatINR(subtotal);
      if (taxRow) taxRow.textContent = DATA.formatINR(tax);
      if (totalRow) totalRow.textContent = DATA.formatINR(grandTotal);

      return {
        perGuest: perGuest,
        subtotal: subtotal,
        tax: tax,
        grandTotal: grandTotal
      };
    }

    tierRadios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        estimatorState.multiplier = parseFloat(radio.value || '1');
        estimatorState.tierLabel = radio.dataset.tierLabel || 'Comfort';
        updateEstimator();
      });
    });

    if (guestDec) {
      guestDec.addEventListener('click', function () {
        if (estimatorState.guests > 1) {
          estimatorState.guests -= 1;
          updateEstimator();
        }
      });
    }

    if (guestInc) {
      guestInc.addEventListener('click', function () {
        if (estimatorState.guests < 12) {
          estimatorState.guests += 1;
          updateEstimator();
        }
      });
    }

    if (bookingModal) {
      setupModalDismiss(bookingModal);
    }

    if (requestBookingBtn && bookingModal) {
      requestBookingBtn.addEventListener('click', function () {
        var totals = updateEstimator();
        var refCode = 'DRS-' + Math.floor(100000 + Math.random() * 900000);
        var chosenDate = dateInput && dateInput.value ? dateInput.value : 'Flexible Dates';

        var summaryEl = document.getElementById('booking-modal-summary');
        if (summaryEl) {
          summaryEl.innerHTML =
            '<div class="modal__summary-row"><span>Reference ID</span><strong class="tabular-nums">' + refCode + '</strong></div>' +
            '<div class="modal__summary-row"><span>Journey</span><strong>' + escapeHTML(pkg.title) + '</strong></div>' +
            '<div class="modal__summary-row"><span>Departure Date</span><strong class="tabular-nums">' + escapeHTML(chosenDate) + '</strong></div>' +
            '<div class="modal__summary-row"><span>Stay Tier</span><strong>' + escapeHTML(estimatorState.tierLabel) + ' (' + estimatorState.multiplier + 'x)</strong></div>' +
            '<div class="modal__summary-row"><span>Travelers</span><strong class="tabular-nums">' + estimatorState.guests + (estimatorState.guests === 1 ? ' Guest' : ' Guests') + '</strong></div>' +
            '<div class="modal__summary-row"><span>Estimated Total (incl. 5% GST)</span><strong class="tabular-nums">' + DATA.formatINR(totals.grandTotal) + '</strong></div>';
        }

        var customizeLink = document.getElementById('booking-modal-contact-link');
        if (customizeLink) {
          customizeLink.href = 'contact.html?trip=' + encodeURIComponent(pkg.id);
        }

        openModal(bookingModal);
      });
    }

    updateEstimator();
    renderIcons();
  }

  /* ------------------------------------------------------------------------
     Page 4: About Page Hydration (about.html)
     ------------------------------------------------------------------------ */
  function initAboutPage() {
    var teamGrid = document.getElementById('team-grid');
    if (teamGrid) {
      teamGrid.innerHTML = DATA.curators
        .map(function (person) {
          return (
            '<article class="curator-card reveal-card">' +
            '  <div class="media-frame curator-card__media" data-fallback-label="' + escapeHTML(person.name) + '">' +
            '    <img src="' + escapeHTML(person.image) + '" alt="' + escapeHTML(person.name) + ', ' + escapeHTML(person.role) + '" loading="lazy">' +
            '  </div>' +
            '  <h3 class="curator-card__name">' + escapeHTML(person.name) + '</h3>' +
            '  <p class="curator-card__role">' + escapeHTML(person.role) + '</p>' +
            '  <p class="curator-card__bio">' + escapeHTML(person.bio) + '</p>' +
            '</article>'
          );
        })
        .join('');
    }

    var marqueeTrack = document.getElementById('partner-marquee-track');
    if (marqueeTrack) {
      var doubled = DATA.partners.concat(DATA.partners);
      marqueeTrack.innerHTML = doubled
        .map(function (partner) {
          return (
            '<div class="marquee__item">' +
            '  ' + escapeHTML(partner.name) +
            '  <span>' + escapeHTML(partner.region) + '</span>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     Page 5: Bespoke Contact Planner (contact.html)
     ------------------------------------------------------------------------ */
  function initContactPage() {
    var form = document.getElementById('planner-form');
    if (!form) return;

    var destSelect = document.getElementById('planner-destination');
    if (destSelect) {
      var optionsHTML = '<option value="">Select a curated destination...</option>';
      DATA.packages.forEach(function (pkg) {
        optionsHTML += '<option value="' + escapeHTML(pkg.id) + '">' + escapeHTML(pkg.title) + ' (' + escapeHTML(pkg.duration) + ')</option>';
      });
      optionsHTML += '<option value="bespoke-multi">Custom Multi-Destination Circuit</option>';
      destSelect.innerHTML = optionsHTML;

      var urlTrip = new URLSearchParams(global.location.search).get('trip');
      if (urlTrip) {
        destSelect.value = urlTrip;
      }
    }

    var budgetSlider = document.getElementById('planner-budget');
    var budgetDisplay = document.getElementById('planner-budget-display');
    function updateBudgetLabel() {
      if (!budgetSlider || !budgetDisplay) return;
      var val = parseInt(budgetSlider.value, 10);
      var upper = val + 35000;
      budgetDisplay.textContent = DATA.formatINR(val) + ' – ' + DATA.formatINR(upper) + ' / guest';
    }
    if (budgetSlider) {
      budgetSlider.addEventListener('input', updateBudgetLabel);
      updateBudgetLabel();
    }

    var guestDec = document.getElementById('planner-guest-dec');
    var guestInc = document.getElementById('planner-guest-inc');
    var guestVal = document.getElementById('planner-guest-val');
    var guestCount = 2;

    function updateGuestCount() {
      if (guestVal) guestVal.textContent = String(guestCount);
      if (guestDec) guestDec.disabled = guestCount <= 1;
      if (guestInc) guestInc.disabled = guestCount >= 14;
    }

    if (guestDec) {
      guestDec.addEventListener('click', function () {
        if (guestCount > 1) {
          guestCount -= 1;
          updateGuestCount();
        }
      });
    }

    if (guestInc) {
      guestInc.addEventListener('click', function () {
        if (guestCount < 14) {
          guestCount += 1;
          updateGuestCount();
        }
      });
    }
    updateGuestCount();

    var inquiryModal = document.getElementById('inquiry-modal');
    if (inquiryModal) setupModalDismiss(inquiryModal);

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setFieldError(fieldId, errorId, message) {
      var field = document.getElementById(fieldId);
      var errorEl = document.getElementById(errorId);
      if (field) {
        if (message) {
          field.setAttribute('aria-invalid', 'true');
        } else {
          field.removeAttribute('aria-invalid');
        }
      }
      if (errorEl) {
        errorEl.textContent = message || '';
      }
      return !message;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameInput = document.getElementById('planner-name');
      var emailInput = document.getElementById('planner-email');
      var monthInput = document.getElementById('planner-month');
      var notesInput = document.getElementById('planner-notes');

      var validName = setFieldError(
        'planner-name',
        'err-name',
        nameInput && nameInput.value.trim().length >= 2 ? '' : 'Please enter your full name.'
      );
      var validEmail = setFieldError(
        'planner-email',
        'err-email',
        emailInput && emailPattern.test(emailInput.value.trim()) ? '' : 'Please provide a valid email address.'
      );
      var validDest = setFieldError(
        'planner-destination',
        'err-destination',
        destSelect && destSelect.value ? '' : 'Please choose a destination or custom circuit.'
      );
      var validMonth = setFieldError(
        'planner-month',
        'err-month',
        monthInput && monthInput.value ? '' : 'Please choose your target travel window.'
      );

      if (!validName || !validEmail || !validDest || !validMonth) {
        showToast('Please check the highlighted planner fields.');
        return;
      }

      var selectedText = destSelect.options[destSelect.selectedIndex].text;
      var refId = 'DRP-' + Math.floor(10000 + Math.random() * 90000);
      var summary = document.getElementById('inquiry-modal-summary');

      if (summary) {
        summary.innerHTML =
          '<div class="modal__summary-row"><span>Dossier Reference</span><strong class="tabular-nums">' + refId + '</strong></div>' +
          '<div class="modal__summary-row"><span>Traveler</span><strong>' + escapeHTML(nameInput.value.trim()) + '</strong></div>' +
          '<div class="modal__summary-row"><span>Email</span><strong>' + escapeHTML(emailInput.value.trim()) + '</strong></div>' +
          '<div class="modal__summary-row"><span>Curated Interest</span><strong>' + escapeHTML(selectedText) + '</strong></div>' +
          '<div class="modal__summary-row"><span>Target Window</span><strong>' + escapeHTML(monthInput.value) + '</strong></div>' +
          '<div class="modal__summary-row"><span>Party Size</span><strong class="tabular-nums">' + guestCount + (guestCount === 1 ? ' Guest' : ' Guests') + '</strong></div>' +
          '<div class="modal__summary-row"><span>Budget Range</span><strong class="tabular-nums">' + escapeHTML(budgetDisplay ? budgetDisplay.textContent : '') + '</strong></div>' +
          (notesInput && notesInput.value.trim()
            ? '<div class="modal__summary-row"><span>Preferences</span><strong>' + escapeHTML(notesInput.value.trim()) + '</strong></div>'
            : '');
      }

      if (inquiryModal) {
        openModal(inquiryModal);
      }
      form.reset();
      guestCount = 2;
      updateGuestCount();
      updateBudgetLabel();
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap Sequence
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    setupImageFallbackHandler();
    initNavigation();
    initFooterNewsletter();

    initHomePage();
    initCatalogPage();
    initPackagePage();
    initAboutPage();
    initContactPage();

    renderIcons();

    if (global.DrashyaAnimations && typeof global.DrashyaAnimations.init === 'function') {
      global.DrashyaAnimations.init();
    }
  });
})(window);
