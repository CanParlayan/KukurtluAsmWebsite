(function () {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.site-nav a');

  if (menuToggle && header) {
    menuToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (header.classList.contains('menu-open')) {
          header.classList.remove('menu-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  const updateHeaderOnScroll = () => {
    if (!header) return;
    const shouldElevate = window.scrollY > 12;
    header.classList.toggle('is-scrolled', shouldElevate);
  };

  updateHeaderOnScroll();
  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });

  const gallery = document.querySelector('[data-gallery]');
  if (gallery) {
    const slides = Array.from(gallery.querySelectorAll('.gallery-slide'));
    const indicatorsWrapper = document.querySelector('[data-indicators]');
    const indicators = indicatorsWrapper ? Array.from(indicatorsWrapper.querySelectorAll('button')) : [];
    const prevButton = gallery.querySelector('[data-direction="prev"]');
    const nextButton = gallery.querySelector('[data-direction="next"]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIndex = 0;
    let autoAdvanceTimer;

    const setActiveSlide = (index) => {
      const boundedIndex = (index + slides.length) % slides.length;
      activeIndex = boundedIndex;

      slides.forEach((slide, idx) => {
        const isActive = idx === boundedIndex;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
      });

      indicators.forEach((indicator, idx) => {
        const isActive = idx === boundedIndex;
        indicator.classList.toggle('is-active', isActive);
        indicator.setAttribute('aria-pressed', String(isActive));
      });
    };

    const moveSlide = (step) => {
      setActiveSlide(activeIndex + step);
    };

    const clearAutoAdvance = () => {
      if (autoAdvanceTimer) {
        window.clearInterval(autoAdvanceTimer);
        autoAdvanceTimer = undefined;
      }
    };

    const startAutoAdvance = () => {
      if (prefersReducedMotion || slides.length <= 1) {
        return;
      }
      clearAutoAdvance();
      autoAdvanceTimer = window.setInterval(() => moveSlide(1), 7000);
    };

    prevButton?.addEventListener('click', () => {
      moveSlide(-1);
      startAutoAdvance();
    });

    nextButton?.addEventListener('click', () => {
      moveSlide(1);
      startAutoAdvance();
    });

    indicators.forEach((indicator) => {
      indicator.addEventListener('click', () => {
        const targetIndex = Number(indicator.dataset.target);
        if (!Number.isNaN(targetIndex)) {
          setActiveSlide(targetIndex);
          startAutoAdvance();
        }
      });
    });

    gallery.addEventListener('pointerenter', clearAutoAdvance);
    gallery.addEventListener('pointerleave', startAutoAdvance);
    gallery.addEventListener('focusin', clearAutoAdvance);
    gallery.addEventListener('focusout', startAutoAdvance);

    setActiveSlide(0);
    startAutoAdvance();
  }

  const yearTarget = document.querySelector('[data-year]');
  if (yearTarget) {
    yearTarget.textContent = String(new Date().getFullYear());
  }
})();
