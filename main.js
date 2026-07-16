/* ═══════════════════════════════════════════════
   SUPER TRAVEL — main.js
   Scroll reveals · Nav · Mobile menu · Form
═══════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────
   1. REVEAL-UP — Intersection Observer
────────────────────────────────────────────── */
(function initRevealUp() {
  const elements = document.querySelectorAll('.reveal-up');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ──────────────────────────────────────────────
   2. NAV — scroll shadow & active link highlight
────────────────────────────────────────────── */
(function initNav() {
  var nav = document.getElementById('main-nav');
  if (!nav) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      nav.style.boxShadow = '0 2px 32px rgba(38, 38, 38, 0.06)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }, { passive: true });

  // Active nav link on scroll
  var sections = document.querySelectorAll('section[id], div[id]');
  var navLinks = document.querySelectorAll('.nav__link');

  function setActiveLink() {
    var scrollY = window.scrollY;
    sections.forEach(function (section) {
      var sectionTop = section.offsetTop - 120;
      var sectionHeight = section.offsetHeight;
      var id = section.getAttribute('id');
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('nav__link--active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('nav__link--active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
})();

/* ──────────────────────────────────────────────
   3. MOBILE MENU — open / close / links
────────────────────────────────────────────── */
(function initMobileMenu() {
  var hamburger = document.getElementById('nav-hamburger');
  var mobileMenu = document.getElementById('mobile-menu');
  var closeBtn = document.getElementById('mobile-close');
  var mobileLinks = document.querySelectorAll('.mobile-menu__link');

  if (!hamburger || !mobileMenu || !closeBtn) return;

  function openMenu() {
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });
})();

/* ──────────────────────────────────────────────
   4. SMOOTH SCROLL for anchor links
────────────────────────────────────────────── */
(function initSmoothScroll() {
  var anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var navHeight = 80;
        var targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });
})();

/* ──────────────────────────────────────────────
   5. CONTACT FORM — simple validation & feedback
────────────────────────────────────────────── */
(function initContactForm() {
  var form = document.getElementById('contact-form');
  var submitBtn = document.getElementById('contact-submit-btn');
  if (!form || !submitBtn) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('form-name');
    var email = document.getElementById('form-email');
    var isValid = true;

    // Clear previous errors
    [name, email].forEach(function (field) {
      field.style.borderColor = '';
    });

    if (!name.value.trim()) {
      name.style.borderColor = '#e4a4bd';
      name.focus();
      isValid = false;
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.style.borderColor = '#e4a4bd';
      if (isValid) email.focus();
      isValid = false;
    }

    if (!isValid) return;

    // Simulate send
    var originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending\u2026';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    setTimeout(function () {
      submitBtn.textContent = 'Enquiry Sent \u2714';
      submitBtn.style.background = '#5a9a7a';
      setTimeout(function () {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '';
        submitBtn.style.background = '';
        form.reset();
      }, 3000);
    }, 1200);
  });
})();

/* ──────────────────────────────────────────────
   6. PARALLAX — subtle hero image depth
────────────────────────────────────────────── */
(function initParallax() {
  var heroImg = document.querySelector('.hero__img');
  if (!heroImg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', function () {
    var scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroImg.style.transform = 'scale(1) translateY(' + (scrollY * 0.08) + 'px)';
    }
  }, { passive: true });
})();
