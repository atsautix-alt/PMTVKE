document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const currentPage = getCurrentFileName();

  requestAnimationFrame(() => {
    document.body.classList.add('page-ready');
  });

  setupPageTransitions();

  const revealTargets = Array.from(
    document.querySelectorAll(
      '.hero-copy, .hero-panel, .hero-carousel, .section-head, .trend-main, .t-card, .mr-item, .v-card, .orig-card, .nl-box, .ad-box, .ad-pkg, .card, .lead-card, .side-panel, .story-card, .metric-card, .feature-band, .callout-card, .contact-card, .form-card, .faq-card, .footer-spotlight, .footer-panel, .footer-bottom-bar'
    )
  ).filter((element) => !element.closest('.mobile-menu-panel, .mobile-dock'));

  const groupCounts = new WeakMap();
  revealTargets.forEach((element) => {
    if (element.classList.contains('reveal')) return;
    element.classList.add('reveal');
    const group =
      element.closest('section, .section, .trending-grid, .vscroll, .orig-grid, .ad-packages, .footer-main-grid, .hero-content, main') ||
      document.body;
    const count = groupCounts.get(group) || 0;
    element.style.setProperty('--reveal-delay', `${Math.min(count * 0.055, 0.3)}s`);
    groupCounts.set(group, count + 1);
  });

  if (!prefersReducedMotion) {
    document.body.classList.add('motion-enhanced');
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -12% 0px'
      }
    );

    revealTargets.forEach((element) => observer.observe(element));
  }

  if (prefersReducedMotion) return;

  const heroSection = document.querySelector('.hero, .page-hero');
  let ticking = false;

  const updateHeroParallax = () => {
    ticking = false;
    if (!heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    const offset = Math.max(Math.min(rect.top * -0.06, 20), -20);
    heroSection.style.setProperty('--hero-parallax', `${offset}px`);
  };

  const requestParallax = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateHeroParallax);
  };

  updateHeroParallax();
  window.addEventListener('scroll', requestParallax, { passive: true });
  window.addEventListener('resize', requestParallax, { passive: true });

  function setupPageTransitions() {
    if ('startViewTransition' in document) return;

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download')) return;

      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;

      const url = new URL(rawHref, window.location.href);
      if (url.origin !== window.location.origin) return;

      const destinationPage = decodeURIComponent(url.pathname.split('/').pop() || 'pmtv_premium_website (1).html');
      const destinationHash = url.hash || '';
      if (destinationPage === currentPage && destinationHash) return;
      if (destinationPage === currentPage && !destinationHash) return;

      event.preventDefault();
      document.body.classList.add('page-leaving');
      window.setTimeout(() => {
        window.location.href = url.href;
      }, prefersReducedMotion ? 0 : 180);
    });
  }

  function getCurrentFileName() {
    const segments = window.location.pathname.split('/');
    return decodeURIComponent(segments[segments.length - 1] || 'pmtv_premium_website (1).html');
  }
});
