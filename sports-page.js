document.addEventListener('DOMContentLoaded', () => {
  initSportsSlider();
  initSportsFilters();
  initSportsSubnav();
  initSportsReveals();
});

function initSportsSlider() {
  const slider = document.querySelector('[data-sports-slider]');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('.sports-slide'));
  const dots = Array.from(slider.querySelectorAll('.sports-dot'));
  const prevButton = slider.querySelector('[data-slide-nav="prev"]');
  const nextButton = slider.querySelector('[data-slide-nav="next"]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
  let autoTimer = null;
  let touchStartX = 0;

  if (currentIndex < 0) currentIndex = 0;

  const setSlide = (nextIndex) => {
    currentIndex = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const isActive = index === currentIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === currentIndex);
      dot.setAttribute('aria-current', index === currentIndex ? 'true' : 'false');
    });
  };

  const stopAuto = () => {
    if (!autoTimer) return;
    window.clearInterval(autoTimer);
    autoTimer = null;
  };

  const startAuto = () => {
    if (prefersReducedMotion) return;
    stopAuto();
    autoTimer = window.setInterval(() => setSlide(currentIndex + 1), 6500);
  };

  prevButton?.addEventListener('click', () => {
    setSlide(currentIndex - 1);
    startAuto();
  });

  nextButton?.addEventListener('click', () => {
    setSlide(currentIndex + 1);
    startAuto();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      setSlide(index);
      startAuto();
    });
  });

  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);

  slider.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0]?.clientX || 0;
  }, { passive: true });

  slider.addEventListener('touchend', (event) => {
    const endX = event.changedTouches[0]?.clientX || 0;
    const delta = endX - touchStartX;
    if (Math.abs(delta) < 36) return;
    setSlide(delta > 0 ? currentIndex - 1 : currentIndex + 1);
    startAuto();
  }, { passive: true });

  setSlide(currentIndex);
  startAuto();
}

function initSportsFilters() {
  const pills = Array.from(document.querySelectorAll('.sports-filter-pill'));
  const cards = Array.from(document.querySelectorAll('.sports-article-card'));
  const loadMoreButton = document.querySelector('.sports-load-more');
  if (!pills.length || !cards.length || !loadMoreButton) return;

  let activeFilter = 'all';
  let visibleCount = 6;

  const renderCards = () => {
    const filtered = cards.filter((card) => activeFilter === 'all' || card.dataset.sport === activeFilter);
    cards.forEach((card) => card.classList.add('sports-hidden'));
    filtered.slice(0, visibleCount).forEach((card) => card.classList.remove('sports-hidden'));
    loadMoreButton.classList.toggle('sports-hidden', filtered.length <= visibleCount);
  };

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeFilter = pill.dataset.filter || 'all';
      visibleCount = 6;
      pills.forEach((item) => item.classList.toggle('is-active', item === pill));
      renderCards();
    });
  });

  loadMoreButton.addEventListener('click', () => {
    visibleCount += 3;
    renderCards();
  });

  renderCards();
}

function initSportsSubnav() {
  const links = Array.from(document.querySelectorAll('.sports-subnav-link'));
  if (!links.length || !('IntersectionObserver' in window)) return;

  const sectionMap = links
    .map((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  const setActive = (activeTarget) => {
    sectionMap.forEach(({ link, target }) => {
      link.classList.toggle('is-active', target === activeTarget);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target);
    },
    {
      rootMargin: '-30% 0px -55% 0px',
      threshold: [0.18, 0.32, 0.52]
    }
  );

  sectionMap.forEach(({ target }) => observer.observe(target));
}

function initSportsReveals() {
  const elements = Array.from(document.querySelectorAll('.sports-reveal'));
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const groupCounts = new WeakMap();

  elements.forEach((element) => {
    if (!element.classList.contains('reveal')) {
      element.classList.add('reveal');
    }
    const group = element.closest('section, header, .sports-live-band, .sports-hero-wrap') || document.body;
    const count = groupCounts.get(group) || 0;
    element.style.setProperty('--reveal-delay', `${Math.min(count * 0.05, 0.28)}s`);
    groupCounts.set(group, count + 1);
  });

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -12% 0px'
    }
  );

  elements.forEach((element) => observer.observe(element));
}
