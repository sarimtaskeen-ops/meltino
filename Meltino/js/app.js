/* MELTINO — Main Application */

(function () {
  'use strict';

  const PRICE_PER_GRAM = 2;
  const WEIGHT_PRESETS = [
    { label: 'Small Treat', weight: 80, desc: 'A light indulgence' },
    { label: 'Regular Cup', weight: 180, desc: 'Our most popular size' },
    { label: 'Sharing Bowl', weight: 350, desc: 'Perfect for two' }
  ];

  const YOGURT_MENU = [
    {
      name: 'Classic Strawberry Vanilla',
      desc: 'Sun-ripened strawberries folded into silky Madagascar vanilla froyo.',
      image: 'assets/images/yogurt/Classic Strawberry Vanilla',
      featured: true
    },
    {
      name: 'Chocolate Brownie Crunch',
      desc: 'Rich Belgian cocoa swirled with fudgy brownie pieces and dark chocolate.',
      image: 'assets/images/yogurt/Choclate brownie crunch',
      featured: true
    },
    {
      name: 'Mango',
      desc: 'Alphonso mango purée meets creamy tart base — sunshine in every spoonful.',
      image: 'assets/images/yogurt/mango',
      featured: true
    },
    {
      name: 'Berry Swirl',
      desc: 'Blueberry, raspberry, and blackberry ribbons in a cloud-soft vanilla base.',
      image: 'assets/images/yogurt/berry-swirl',
      featured: false
    },
    {
      name: 'Classic Vanilla Bean',
      desc: 'Pure Tahitian vanilla with live cultures — timeless and elegantly simple.',
      image: 'assets/images/yogurt/classic-vanilla',
      featured: false
    },
    {
      name: 'Matcha Cloud',
      desc: 'Ceremonial grade matcha blended into our signature light, airy froyo.',
      image: 'assets/images/yogurt/matcha-cloud',
      featured: false
    }
  ];

  const COOKIE_MENU = [
    {
      name: 'Belgian Chocolate Chip',
      desc: 'Hand-baked with Callebaut dark chips and real butter — crisp edges, chewy center.',
      image: 'assets/images/cookies/belgian-chocolate-chip',
      price: 'Rs. 180'
    },
    {
      name: 'Double Chocolate',
      desc: 'Cocoa-rich dough loaded with molten chocolate chunks. Decadently soft.',
      image: 'assets/images/cookies/double-chocolate',
      price: 'Rs. 200'
    },
    {
      name: 'Salted Caramel',
      desc: 'Golden caramel swirls with a whisper of sea salt on a buttery base.',
      image: 'assets/images/cookies/salted-caramel',
      price: 'Rs. 190'
    },
    {
      name: 'Macadamia White Chocolate',
      desc: 'Roasted macadamia nuts and creamy white chocolate in every golden bite.',
      image: 'assets/images/cookies/macadamia-white',
      price: 'Rs. 220'
    }
  ];

  const GALLERY = [
    { src: 'assets/images/gallery/01', alt: 'Meltino strawberry froyo cup' },
    { src: 'assets/images/gallery/02', alt: 'Meltino café interior' },
    { src: 'assets/images/gallery/03', alt: 'Fresh baked cookies display' },
    { src: 'assets/images/gallery/04', alt: 'Topping bar at Meltino' },
    { src: 'assets/images/gallery/05', alt: 'Mango tropical froyo swirl' },
    { src: 'assets/images/gallery/06', alt: 'Berry swirl frozen yogurt' }
  ];

  /* ── Image helpers ── */
  const RASTER_EXTENSIONS = ['.jpg', '.jpeg', '.webp', '.png'];

  function initImages() {
    document.querySelectorAll('img[data-src-base]').forEach(function (img) {
      if (img.dataset.imageInit === 'true') return;
      img.dataset.imageInit = 'true';

      var base = img.getAttribute('data-src-base');
      var fallback = base + '.svg';

      // Show SVG immediately so images are always visible (works on file:// too)
      img.src = fallback;

      // Upgrade to real photo if user has added one
      var i = 0;
      function tryUpgrade() {
        if (i >= RASTER_EXTENSIONS.length) return;
        var probe = new Image();
        probe.onload = function () {
          img.src = base + RASTER_EXTENSIONS[i];
        };
        probe.onerror = function () {
          i++;
          tryUpgrade();
        };
        probe.src = base + RASTER_EXTENSIONS[i];
      }
      tryUpgrade();
    });
  }

  /* ── Navigation ── */
  function initNav() {
    var nav = document.getElementById('mainNav');
    var mobileToggle = document.getElementById('mobileToggle');
    var mobileMenu = document.getElementById('mobileMenu');
    var mobileClose = document.getElementById('mobileClose');

    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });

    function openMobile() {
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeMobile() {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openMobile);
    if (mobileClose) mobileClose.addEventListener('click', closeMobile);
    if (mobileMenu) {
      mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMobile);
      });
    }

    // Active section highlight
    var sections = document.querySelectorAll('section[id], header[id]');
    var navLinks = document.querySelectorAll('[data-nav]');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle('text-sky-500', link.getAttribute('data-nav') === id);
              link.classList.toggle('font-semibold', link.getAttribute('data-nav') === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ── Button ripple ── */
  function initRipple() {
    document.querySelectorAll('.btn-primary, .btn-ripple').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var ripple = document.createElement('span');
        ripple.classList.add('ripple');
        var rect = btn.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(ripple);
        setTimeout(function () { ripple.remove(); }, 600);
      });
    });
  }

  /* ── Menu tabs ── */
  function createProductCard(item, isYogurt) {
    var priceHtml = isYogurt
      ? '<span class="price-tag">Rs. 2 per gram</span>'
      : '<span class="price-tag">' + item.price + '</span>';

    return (
      '<article class="card-premium group menu-card">' +
        '<div class="img-zoom-wrap aspect-square">' +
          '<img data-src-base="' + item.image + '" alt="' + item.name + '" loading="lazy" width="400" height="400">' +
        '</div>' +
        '<div class="p-6">' +
          '<h3 class="font-display text-xl font-bold text-slate-700 mb-2">' + item.name + '</h3>' +
          '<p class="text-sm text-slate-500 leading-relaxed mb-4">' + item.desc + '</p>' +
          priceHtml +
        '</div>' +
      '</article>'
    );
  }

  function renderMenu(category) {
    var grid = document.getElementById('menuGrid');
    var items = category === 'yogurt' ? YOGURT_MENU : COOKIE_MENU;
    grid.innerHTML = items.map(function (item) {
      return createProductCard(item, category === 'yogurt');
    }).join('');
    initImages();
    var cards = grid.querySelectorAll('.menu-card');
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.5, ease: 'power2.out', clearProps: 'transform' }
      );
    }
  }

  function initMenu() {
    var tabs = document.querySelectorAll('.menu-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderMenu(tab.getAttribute('data-category'));
      });
    });
    renderMenu('yogurt');
  }

  /* ── Featured products ── */
  function initFeatured() {
    var container = document.getElementById('featuredGrid');
    if (!container) return;
    var featured = YOGURT_MENU.filter(function (y) { return y.featured; });
    container.innerHTML = featured.map(function (item) {
      return (
        '<article class="card-premium reveal-scale">' +
          '<div class="img-zoom-wrap aspect-[4/5]">' +
            '<img data-src-base="' + item.image + '" alt="' + item.name + '" loading="lazy">' +
          '</div>' +
          '<div class="p-6">' +
            '<h3 class="font-display text-lg font-bold text-slate-700">' + item.name + '</h3>' +
            '<p class="text-sm text-slate-500 mt-2">' + item.desc + '</p>' +
            '<p class="price-tag mt-4">Rs. 2 per gram</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    initImages();
  }

  /* ── Cup Cost Estimator ── */
  function initEstimator() {
    var slider = document.getElementById('weightSlider');
    var weightDisplay = document.getElementById('weightDisplay');
    var priceDisplay = document.getElementById('priceDisplay');
    var suggestionLabel = document.getElementById('suggestionLabel');
    var suggestionDesc = document.getElementById('suggestionDesc');
    var pillsContainer = document.getElementById('weightPills');

    if (!slider) return;

    function updateSliderProgress(val) {
      var min = parseInt(slider.min, 10);
      var max = parseInt(slider.max, 10);
      var progress = ((val - min) / (max - min)) * 100;
      slider.style.setProperty('--slider-progress', progress + '%');
    }

    function getSuggestion(weight) {
      if (weight <= 100) return WEIGHT_PRESETS[0];
      if (weight <= 220) return WEIGHT_PRESETS[1];
      return WEIGHT_PRESETS[2];
    }

    function updateEstimate(weight) {
      weight = parseInt(weight, 10);
      weightDisplay.textContent = weight;
      priceDisplay.textContent = (weight * PRICE_PER_GRAM).toLocaleString();
      var suggestion = getSuggestion(weight);
      suggestionLabel.textContent = suggestion.label;
      suggestionDesc.textContent = suggestion.desc;
      updateSliderProgress(weight);

      pillsContainer.querySelectorAll('.weight-pill').forEach(function (pill) {
        pill.classList.toggle('active', parseInt(pill.getAttribute('data-weight'), 10) === weight);
      });
    }

    WEIGHT_PRESETS.forEach(function (preset) {
      var pill = document.createElement('button');
      pill.className = 'weight-pill';
      pill.setAttribute('data-weight', preset.weight);
      pill.textContent = preset.label + ' (' + preset.weight + 'g)';
      pill.addEventListener('click', function () {
        slider.value = preset.weight;
        updateEstimate(preset.weight);
      });
      pillsContainer.appendChild(pill);
    });

    slider.addEventListener('input', function () {
      updateEstimate(slider.value);
    });

    updateEstimate(slider.value);
  }

  /* ── Gallery & Lightbox ── */
  function initGallery() {
    var container = document.getElementById('galleryGrid');
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxClose = document.getElementById('lightboxClose');

    if (!container) return;

    container.innerHTML = GALLERY.map(function (item, i) {
      var heights = ['h-72', 'h-80', 'h-64', 'h-72', 'h-80', 'h-64'];
      return (
        '<div class="gallery-item reveal-scale" data-index="' + i + '">' +
          '<div class="img-zoom-wrap ' + heights[i % heights.length] + '">' +
            '<img data-src-base="' + item.src + '" alt="' + item.alt + '" loading="lazy">' +
          '</div>' +
          '<div class="overlay">' +
            '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7EC8E3" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    initImages();

    container.addEventListener('click', function (e) {
      var item = e.target.closest('.gallery-item');
      if (!item) return;
      var img = item.querySelector('img');
      if (img && img.src) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* ── Testimonials carousel ── */
  function initTestimonials() {
    var track = document.getElementById('testimonialTrack');
    if (!track) return;

    var testimonials = [
      {
        name: 'Ayesha Khan',
        role: 'Johar Town local',
        text: 'Meltino feels like stepping into a Scandinavian café. The froyo is impossibly light, and I love building my own swirl every time.',
        rating: 5
      },
      {
        name: 'Omar Hassan',
        role: 'Food blogger',
        text: 'Finally, a frozen yogurt spot in Lahore that treats quality seriously. The chocolate brownie crunch is genuinely premium — not overly sweet.',
        rating: 5
      },
      {
        name: 'Sara Malik',
        role: 'Regular customer',
        text: 'The pay-by-weight model is so fair. I grab a small treat after gym, my kids get sharing bowls on weekends. Everyone\'s happy.',
        rating: 5
      },
      {
        name: 'Bilal Ahmed',
        role: 'University student',
        text: 'Clean space, friendly staff, and those cookies are dangerously good. The Belgian chocolate chip paired with vanilla froyo? Perfection.',
        rating: 5
      }
    ];

    function stars(n) {
      var html = '';
      for (var i = 0; i < 5; i++) {
        html += '<svg class="w-4 h-4 ' + (i < n ? 'star-filled' : 'star') + '" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
      }
      return html;
    }

    track.innerHTML = testimonials.map(function (t) {
      return (
        '<div class="card-premium p-8 min-w-[320px] md:min-w-[380px] flex-shrink-0">' +
          '<div class="flex gap-1 mb-4">' + stars(t.rating) + '</div>' +
          '<p class="text-slate-600 leading-relaxed mb-6 italic">"' + t.text + '"</p>' +
          '<div class="flex items-center gap-3">' +
            '<div class="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-500 font-bold text-sm">' + t.name.charAt(0) + '</div>' +
            '<div>' +
              '<p class="font-semibold text-slate-700 text-sm">' + t.name + '</p>' +
              '<p class="text-xs text-slate-400">' + t.role + '</p>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    track.innerHTML += track.innerHTML;
    track.classList.add('testimonial-marquee');
  }

  /* ── Newsletter ── */
  function initNewsletter() {
    var form = document.getElementById('newsletterForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      var btn = form.querySelector('button');
      btn.textContent = 'Subscribed!';
      btn.disabled = true;
      input.value = '';
      setTimeout(function () {
        btn.textContent = 'Subscribe';
        btn.disabled = false;
      }, 3000);
    });
  }

  /* ── GSAP Animations ── */
  function initAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    document.documentElement.classList.add('js-anim-ready');
    gsap.registerPlugin(ScrollTrigger);

    // Hero
    gsap.from('.hero-content > *', {
      opacity: 0,
      y: 40,
      stagger: 0.12,
      duration: 1,
      ease: 'power3.out',
      delay: 0.2
    });

    gsap.from('.hero-visual', {
      opacity: 0,
      scale: 0.92,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.4
    });

    gsap.to('.float-yogurt', {
      y: -20,
      rotation: 3,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Scroll reveals
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      });
    });

    gsap.utils.toArray('.reveal-left').forEach(function (el) {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top 88%' },
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power2.out'
      });
    });

    gsap.utils.toArray('.reveal-right').forEach(function (el) {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top 88%' },
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power2.out'
      });
    });

    gsap.utils.toArray('.reveal-scale').forEach(function (el) {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top 90%' },
        opacity: 1,
        scale: 1,
        duration: 0.7,
        ease: 'back.out(1.2)'
      });
    });

    // Parallax blobs
    gsap.to('.blob-1', {
      scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 },
      y: 120,
      x: 40
    });

    gsap.to('.blob-2', {
      scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 },
      y: 80,
      x: -30
    });

    // Estimator reveal
    gsap.from('#estimator .card-premium', {
      scrollTrigger: { trigger: '#estimator', start: 'top 80%' },
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: 'power2.out'
    });
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', function () {
    initImages();
    initNav();
    initRipple();
    initMenu();
    initFeatured();
    initEstimator();
    initGallery();
    initTestimonials();
    initNewsletter();
    initAnimations();
  });
})();
