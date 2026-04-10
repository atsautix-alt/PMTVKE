document.addEventListener('DOMContentLoaded', () => {
  const logoPath = 'BUDGE-logo.png';
  const homeHref = 'pmtv_premium_website (1).html';
  const media = {
    sautiSol: 'sauti-sol.jpg',
    news: "https://images.unsplash.com/photo-1747774998909-6eaf5d9ce47b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
    sports: "https://images.unsplash.com/photo-1768492263368-46acc6804f14?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
    lifestyle: "https://images.unsplash.com/photo-1747359636487-6ba68244b050?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
    fashion: "https://images.unsplash.com/photo-1770419252355-884cf11fc010?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
    originals: "https://images.unsplash.com/photo-1741991110666-88115e724741?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000"
  };
  const menuItems = [
    { label: 'Home', href: homeHref },
    {
      label: 'News',
      href: 'news.html',
      panel: 'dropdown',
      links: [
        { label: 'Latest News', href: 'news.html#latest-news', meta: 'Fast updates and breaking coverage' },
        { label: 'Top Stories', href: 'news.html#top-stories', meta: 'Most important headlines right now' },
        { label: 'More News', href: 'news.html#more-news', meta: 'Briefs, explainers, and follow-ups' }
      ],
      featured: {
        label: 'Trending',
        title: 'A sharper news feed for Kenya’s fastest-moving stories.',
        text: 'Politics, youth issues, public interest reporting, and cultural context in one premium newsroom flow.',
        href: 'news.html',
        image: media.news
      }
    },
    {
      label: 'Entertainment',
      href: 'entertainment.html',
      panel: 'mega',
      columns: [
        {
          title: 'Coverage',
          links: [
            { label: 'Music', href: 'entertainment.html#music', meta: 'Artists, releases, and live sessions' },
            { label: 'Celebrities', href: 'entertainment.html', meta: 'Profiles, interviews, and culture moments' },
            { label: 'TV & Film', href: 'entertainment.html#film-tv', meta: 'Screen culture, reviews, and features' }
          ]
        },
        {
          title: 'Culture',
          links: [
            { label: 'Fashion', href: 'fashion.html', meta: 'Style, runway, and creator looks' },
            { label: 'Viral Trends', href: 'entertainment.html#events-more', meta: 'What audiences are sharing now' },
            { label: 'Events', href: 'entertainment.html#events-more', meta: 'Launches, nightlife, and festivals' }
          ]
        }
      ],
      featured: {
        label: 'Featured',
        title: 'Sauti Sol still defines the region’s premium music conversation.',
        text: 'Open the entertainment desk for music, events, celebrity stories, and the visual culture shaping East Africa right now.',
        href: 'entertainment.html',
        image: media.sautiSol
      }
    },
    {
      label: 'Sports',
      href: 'sports.html',
      panel: 'mega',
      columns: [
        {
          title: 'Popular',
          links: [
            { label: 'Football', href: 'sports.html#football', meta: 'National team, clubs, and fan culture' },
            { label: 'Basketball', href: 'sports.html#all-sports', meta: 'League stories and youth competition' },
            { label: 'Rugby', href: 'sports.html#all-sports', meta: 'Sevens, clubs, and tournament energy' }
          ]
        },
        {
          title: 'More Sports',
          links: [
            { label: 'Athletics', href: 'sports.html#all-sports', meta: 'Track stories and elite performance' },
            { label: 'Formula 1', href: 'sports.html#all-sports', meta: 'Global motorsport and fan reaction' },
            { label: 'Boxing', href: 'sports.html#all-sports', meta: 'Fight nights and athlete features' }
          ]
        }
      ],
      featured: {
        label: 'Live',
        title: 'Big-match analysis and athlete stories built for a modern sports audience.',
        text: 'From Harambee Stars conversations to wider East African sporting culture, the desk stays visual, fast, and premium.',
        href: 'sports.html',
        image: media.sports
      }
    },
    {
      label: 'Lifestyle',
      href: 'lifestyle.html',
      panel: 'mega',
      columns: [
        {
          title: 'Lifestyle',
          links: [
            { label: 'Wellness & Fitness', href: 'lifestyle.html#health-fitness', meta: 'Health, movement, and modern routines' },
            { label: 'Food & Travel', href: 'lifestyle.html#food-travel', meta: 'Discovery, dining, and destination stories' },
            { label: 'Fashion', href: 'fashion.html', meta: 'Style moments that overlap with culture' }
          ]
        },
        {
          title: 'Read Next',
          links: [
            { label: 'City Guides', href: 'lifestyle.html#food-travel', meta: 'Neighborhoods, weekends, and soft features' },
            { label: 'Home & Living', href: 'lifestyle.html#food-travel', meta: 'Design, hosting, and living spaces' },
            { label: 'Body & Mind', href: 'lifestyle.html#health-fitness', meta: 'Balance, routines, and personal growth' }
          ]
        }
      ],
      featured: {
        label: 'Popular',
        title: 'Lifestyle coverage with more warmth, better photography, and calmer pace.',
        text: 'Explore wellness, travel, food, and living stories designed to feel editorial instead of generic.',
        href: 'lifestyle.html',
        image: media.lifestyle
      }
    },
    { label: 'Fashion', href: 'fashion.html' },
    {
      label: 'Originals',
      href: 'originals.html',
      panel: 'mega',
      columns: [
        {
          title: 'Shows',
          links: [
            { label: 'Political Hour', href: 'originals.html', meta: 'Studio talk and public conversation' },
            { label: 'City Signals', href: 'originals.html', meta: 'Culture-led documentaries and city stories' },
            { label: 'Night Culture', href: 'originals.html', meta: 'After-dark scenes and event energy' }
          ]
        },
        {
          title: 'Formats',
          links: [
            { label: 'Interviews', href: 'originals.html', meta: 'Creators, public figures, and fresh voices' },
            { label: 'Docu Shorts', href: 'originals.html', meta: 'Fast, visual, story-led originals' },
            { label: 'Pitch A Format', href: 'contact.html', meta: 'Bring ideas to the PMTV team' }
          ]
        }
      ],
      featured: {
        label: 'Featured',
        title: 'Owned PMTV formats that feel built for modern media audiences.',
        text: 'Series, interviews, documentaries, and cultural shows all live inside a cleaner originals destination.',
        href: 'originals.html',
        image: media.originals
      }
    },
    { label: 'About', href: 'about.html' },
    { label: 'Contact Us', href: 'contact.html' }
  ];
  const tickerItems = [
    "Kenya's youth unemployment hits record high as tech sector offers new hope",
    'East African music awards spotlight the next generation of creators',
    'Nairobi fashion week returns with designers from across East Africa',
    'Creator economy report shows stronger growth for digital talent in Kenya',
    'Harambee Stars build fresh momentum ahead of the next major fixtures'
  ];
  const socials = [
    {
      label: 'Instagram',
      svg: "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 3.675A6.162 6.162 0 1 0 18.162 12 6.162 6.162 0 0 0 12 5.838zm0 10.162A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.406-11.845a1.44 1.44 0 1 0 1.439 1.44 1.44 1.44 0 0 0-1.439-1.44z'/></svg>"
    },
    {
      label: 'YouTube',
      svg: "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z'/></svg>"
    },
    {
      label: 'TikTok',
      svg: "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'/></svg>"
    },
    {
      label: 'X',
      svg: "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.745l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'/></svg>"
    },
    {
      label: 'WhatsApp',
      svg: "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z'/></svg>"
    },
    {
      label: 'Telegram',
      svg: "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z'/></svg>"
    }
  ];
  const socialHrefs = {
    Instagram: 'https://www.instagram.com/',
    YouTube: 'https://www.youtube.com/',
    TikTok: 'https://www.tiktok.com/',
    X: 'https://x.com/',
    WhatsApp: 'https://www.whatsapp.com/',
    Telegram: 'https://telegram.org/'
  };
  const icons = {
    search:
      "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M10.5 3a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Zm8.914 12.5 1.586 1.586L19.586 21 18 19.414l1.414-1.914Z'/></svg>",
    menu:
      "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M4 7h16v2H4V7Zm0 5h16v2H4v-2Zm0 5h16v2H4v-2Z'/></svg>",
    close:
      "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='m18.3 5.71-1.41-1.42L12 9.17 7.11 4.29 5.7 5.71 10.59 10.6 5.7 15.49l1.41 1.41L12 12.01l4.89 4.89 1.41-1.41-4.89-4.89 4.89-4.89Z'/></svg>",
    home:
      "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M12 3 3 10.2V21h6.6v-6h4.8v6H21V10.2L12 3Z'/></svg>",
    news:
      "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M4 4h13a3 3 0 0 1 3 3v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4Zm4 4v2h8V8H8Zm0 4v2h8v-2H8Zm-2-4H5v2h1V8Zm0 4H5v2h1v-2Z'/></svg>",
    live:
      "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M12 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 3.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Zm7.64-3.8 1.42 1.42A12.97 12.97 0 0 1 24 12c0 1.94-.42 3.8-1.18 5.45l-1.44-1.44A9.9 9.9 0 0 0 22 12c0-1.59-.36-3.09-.99-4.42l-1.37-1.38ZM2.99 7.58A9.84 9.84 0 0 0 2 12c0 1.59.36 3.09.99 4.42l-1.42 1.42A11.84 11.84 0 0 1 0 12c0-1.95.47-3.8 1.29-5.42l1.7 1Z'/></svg>",
    external:
      "<svg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'><path d='M14 5h5v5h-2V8.41l-6.29 6.3-1.42-1.42 6.3-6.29H14V5ZM6 7h5v2H8v7h7v-3h2v5H6V7Z'/></svg>"
  };
  const currentPage = getCurrentFileName();

  ensureLogoImages();

  const navRoot = document.querySelector('.site-nav') || document.querySelector('body > nav');
  const shell = navRoot ? navRoot.querySelector('.nav-shell, .nav-wrap') : null;

  if (shell) {
    normalizeDesktopNav(shell);
    setupDesktopPanels(shell);
    buildMobileNavigation(shell);
  }

  ensureTicker(navRoot);
  renderSharedFooter();
  ensureLogoImages();

  function getCurrentFileName() {
    const segments = window.location.pathname.split('/');
    return decodeURIComponent(segments[segments.length - 1] || homeHref);
  }

  function stripHash(href) {
    return decodeURIComponent((href || '').split('#')[0].split('/').pop() || homeHref);
  }

  function isActivePage(href) {
    const file = stripHash(href);
    return file === currentPage || (currentPage === '' && file === homeHref);
  }

  function isItemActive(item) {
    if (isActivePage(item.href)) return true;

    const childLinks = flattenMenuLinks(item);
    return childLinks.some((link) => isActivePage(link.href));
  }

  function flattenMenuLinks(item) {
    const direct = item.links || [];
    const childColumns = item.columns ? item.columns.flatMap((column) => column.links || []) : [];
    return [...direct, ...childColumns];
  }

  function ensureLogoImages() {
    document.querySelectorAll('.logo-img, .footer-logo-img, .footer-brand-logo, .brand-logo').forEach((img) => {
      img.src = logoPath;
      img.alt = 'PMTV Kenya';
    });

    document.querySelectorAll('.site-nav .brand, body > nav .brand').forEach((brand) => {
      brand.innerHTML = `<img class="brand-logo" src="${logoPath}" alt="PMTV Kenya">`;
    });
  }

  function buildDesktopLinks(baseClass) {
    return menuItems
      .map((item) => {
        const active = isItemActive(item);
        if (!item.panel) {
          return `<a class="${baseClass}${active ? ' active' : ''}" href="${item.href}">${item.label}</a>`;
        }

        const panelClass = item.panel === 'mega' ? 'nav-dropdown nav-mega-panel' : 'nav-dropdown nav-dropdown-panel';
        const panelMarkup = item.panel === 'mega' ? buildMegaPanel(item) : buildDropdownPanel(item);

        return `<div class="nav-item has-dropdown${item.panel === 'mega' ? ' is-mega' : ''}${active ? ' active' : ''}">
          <a class="${baseClass} dropdown-toggle${active ? ' active' : ''}" href="${item.href}">
            ${item.label}
            <span class="nav-caret" aria-hidden="true"></span>
          </a>
          <div class="${panelClass}">${panelMarkup}</div>
        </div>`;
      })
      .join('');
  }

  function buildDropdownPanel(item) {
    const links = (item.links || [])
      .map(
        (link) => `<a class="nav-dropdown-link" href="${link.href}">
          <span class="nav-dropdown-label">${link.label}</span>
          ${link.meta ? `<span class="nav-dropdown-meta">${link.meta}</span>` : ''}
        </a>`
      )
      .join('');

    return `<div class="nav-panel-grid">
      <div class="nav-panel-column">
        <div class="nav-panel-kicker">Sections</div>
        <div class="nav-panel-links">${links}</div>
      </div>
      ${item.featured ? buildFeatureCard(item.featured, 'compact') : ''}
    </div>
    <div class="nav-panel-footer">
      <a class="nav-view-all" href="${item.href}">View All</a>
    </div>`;
  }

  function buildMegaPanel(item) {
    const columns = (item.columns || [])
      .map(
        (column) => `<div class="nav-panel-column">
          <div class="nav-panel-kicker">${column.title}</div>
          <div class="nav-panel-links">
            ${(column.links || [])
              .map(
                (link) => `<a class="nav-dropdown-link" href="${link.href}">
                  <span class="nav-dropdown-label">${link.label}</span>
                  ${link.meta ? `<span class="nav-dropdown-meta">${link.meta}</span>` : ''}
                </a>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');

    return `<div class="nav-mega-grid">
      <div class="nav-mega-columns">${columns}</div>
      ${item.featured ? buildFeatureCard(item.featured, 'large') : ''}
    </div>
    <div class="nav-panel-footer">
      <a class="nav-view-all" href="${item.href}">View All</a>
    </div>`;
  }

  function buildFeatureCard(featured, size) {
    return `<a class="nav-feature-card ${size}" href="${featured.href}" style="--feature-image:url('${featured.image}')">
      <div class="nav-feature-media"></div>
      <div class="nav-feature-content">
        <span class="nav-feature-tag">${featured.label}</span>
        <div class="nav-feature-title">${featured.title}</div>
        <div class="nav-feature-text">${featured.text}</div>
        <span class="nav-feature-link">Open Story</span>
      </div>
    </a>`;
  }

  function normalizeDesktopNav(shellNode) {
    if (shellNode.dataset.shellReady === 'true') return;

    const linksContainer = shellNode.querySelector('.nav-links, .page-links');
    const baseClass = linksContainer && linksContainer.classList.contains('page-links') ? 'page-link' : 'nav-link';
    const capturedCta = shellNode.querySelector('.nav-cta, .nav-link.external');

    if (linksContainer) {
      linksContainer.innerHTML = buildDesktopLinks(baseClass);
    }

    const logo = shellNode.querySelector('.logo-img, .brand-logo');
    if (logo && !logo.closest('a')) {
      const logoLink = document.createElement('a');
      logoLink.className = 'brand-link';
      logoLink.href = homeHref;
      logo.replaceWith(logoLink);
      logoLink.appendChild(logo);
    } else if (logo && logo.closest('.brand') && !logo.closest('a.brand-link')) {
      const currentBrand = logo.closest('.brand');
      const logoLink = document.createElement('a');
      logoLink.className = 'brand-link';
      logoLink.href = homeHref;
      logoLink.appendChild(logo.cloneNode(true));
      currentBrand.replaceWith(logoLink);
    }

    let actionWrap = shellNode.querySelector('.nav-actions, .nav-tools');
    if (!actionWrap) {
      actionWrap = document.createElement('div');
      actionWrap.className = linksContainer && linksContainer.classList.contains('page-links') ? 'nav-tools' : 'nav-actions';
      shellNode.appendChild(actionWrap);
    }

    let search = actionWrap.querySelector('.nav-search') || shellNode.querySelector('.nav-search');
    if (!search) {
      search = document.createElement('input');
      search.type = 'text';
      search.className = 'nav-search';
    }
    search.placeholder = 'Search stories';

    let cta = capturedCta;
    if (!cta) {
      cta = document.createElement('a');
    }
    cta.className = 'nav-cta';
    cta.href = 'https://playmaster.co.ke/en/home';
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';
    cta.innerHTML = `<span>Playmaster</span><span class="cta-icon" aria-hidden="true">${icons.external}</span>`;

    if (!actionWrap.contains(search)) {
      actionWrap.appendChild(search);
    }
    if (!actionWrap.contains(cta)) {
      actionWrap.appendChild(cta);
    }

    shellNode.dataset.shellReady = 'true';
  }

  function setupDesktopPanels(shellNode) {
    if (shellNode.dataset.panelsReady === 'true') return;

    const panelItems = Array.from(shellNode.querySelectorAll('.nav-item.has-dropdown'));
    if (panelItems.length === 0) return;

    const root = document.documentElement;
    let closeTimer = null;
    let metricsFrame = null;

    const isDesktop = () => window.matchMedia('(min-width: 981px)').matches;

    const syncPanelAnchor = () => {
      const rect = shellNode.getBoundingClientRect();
      root.style.setProperty('--nav-panel-top', `${Math.round(rect.bottom)}px`);
    };

    const closePanels = () => {
      clearTimeout(closeTimer);
      panelItems.forEach((item) => item.classList.remove('panel-open'));
      document.body.classList.remove('nav-panel-open');
      root.style.setProperty('--nav-panel-shift', '0px');
    };

    const openPanel = (item) => {
      if (!isDesktop()) return;

      clearTimeout(closeTimer);
      syncPanelAnchor();
      panelItems.forEach((panelItem) => panelItem.classList.toggle('panel-open', panelItem === item));

      const panel = item.querySelector('.nav-dropdown');
      const shift = panel ? Math.min(Math.ceil(panel.offsetHeight), 460) : 0;
      root.style.setProperty('--nav-panel-shift', `${shift}px`);
      document.body.classList.add('nav-panel-open');
    };

    const updateOpenPanelMetrics = (item) => {
      if (!item || !isDesktop()) return;

      syncPanelAnchor();
      const panel = item.querySelector('.nav-dropdown');
      const shift = panel ? Math.min(Math.ceil(panel.offsetHeight), 460) : 0;
      root.style.setProperty('--nav-panel-shift', `${shift}px`);
      document.body.classList.add('nav-panel-open');
    };

    panelItems.forEach((item) => {
      const panel = item.querySelector('.nav-dropdown');

      item.addEventListener('mouseenter', () => openPanel(item));
      item.addEventListener('focusin', () => openPanel(item));

      item.addEventListener('mouseleave', () => {
        closeTimer = window.setTimeout(closePanels, 120);
      });

      item.addEventListener('focusout', (event) => {
        if (item.contains(event.relatedTarget)) return;
        closeTimer = window.setTimeout(closePanels, 120);
      });

      if (panel) {
        panel.addEventListener('mouseenter', () => openPanel(item));
        panel.addEventListener('mouseleave', () => {
          closeTimer = window.setTimeout(closePanels, 120);
        });
      }
    });

    const refreshPanelMetrics = () => {
      syncPanelAnchor();

      if (!isDesktop()) {
        closePanels();
        return;
      }

      const openItem = panelItems.find((item) => item.classList.contains('panel-open'));
      if (openItem) {
        updateOpenPanelMetrics(openItem);
      }
    };

    const scheduleRefreshPanelMetrics = () => {
      if (metricsFrame !== null) return;
      metricsFrame = window.requestAnimationFrame(() => {
        metricsFrame = null;
        refreshPanelMetrics();
      });
    };

    syncPanelAnchor();
    window.addEventListener('resize', scheduleRefreshPanelMetrics, { passive: true });
    window.addEventListener('scroll', scheduleRefreshPanelMetrics, { passive: true });
    document.addEventListener('pointerdown', (event) => {
      if (shellNode.contains(event.target)) return;
      const activePanel = document.querySelector('.nav-dropdown:hover');
      if (activePanel) return;
      closePanels();
    });

    shellNode.dataset.panelsReady = 'true';
  }

  function ensureTicker(navNode) {
    if (!navNode) return;

    const existingTicker = document.querySelector('.site-ticker, .ticker');
    if (existingTicker && existingTicker.dataset.shellTicker === 'true') return;
    if (existingTicker) {
      existingTicker.dataset.shellTicker = 'true';
      return;
    }

    const repeated = [...tickerItems, ...tickerItems]
      .map((item) => `<span class="site-ticker-item">${item}</span><span class="site-ticker-item site-ticker-sep">|</span>`)
      .join('');

    navNode.insertAdjacentHTML(
      'afterend',
      `<div class="site-ticker" data-shell-ticker="true" aria-label="Latest updates">
        <div class="site-ticker-label">Updates</div>
        <div class="site-ticker-track">
          <div class="site-ticker-inner">${repeated}</div>
        </div>
      </div>`
    );
  }

  function buildMobileNavigation(shellNode) {
    const actionWrap = shellNode.querySelector('.nav-actions, .nav-tools');
    if (!actionWrap) return;

    if (!actionWrap.querySelector('.mobile-search-toggle')) {
      actionWrap.insertAdjacentHTML(
        'beforeend',
        `<button class="mobile-search-toggle" type="button" aria-label="Search stories">${icons.search}</button>`
      );
    }

    if (!actionWrap.querySelector('.nav-toggle')) {
      actionWrap.insertAdjacentHTML(
        'beforeend',
        `<button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false">${icons.menu}</button>`
      );
    }

    const existingOverlay = document.querySelector('.nav-menu-overlay');
    const existingDock = document.querySelector('.mobile-dock');
    if (!existingOverlay) {
      document.body.insertAdjacentHTML('beforeend', buildDrawerMarkup());
    }
    if (!existingDock) {
      document.body.insertAdjacentHTML('beforeend', buildMobileDockMarkup());
    }

    const drawer = document.querySelector('.mobile-menu-panel');
    const overlay = document.querySelector('.nav-menu-overlay');
    const openButton = shellNode.querySelector('.nav-toggle');
    const closeButton = drawer.querySelector('.mobile-close');
    const searchButton = shellNode.querySelector('.mobile-search-toggle');
    const bottomSearch = document.querySelector('.mobile-dock-link.search-trigger');
    const bottomMenu = document.querySelector('.mobile-dock-link.menu-trigger');
    const drawerSearch = drawer.querySelector('.nav-search');

    const openDrawer = (focusSearch = false) => {
      document.body.classList.add('menu-open');
      openButton.setAttribute('aria-expanded', 'true');
      if (focusSearch) {
        window.setTimeout(() => drawerSearch.focus(), 220);
      }
    };

    const closeDrawer = () => {
      document.body.classList.remove('menu-open');
      openButton.setAttribute('aria-expanded', 'false');
    };

    openButton.addEventListener('click', () => openDrawer(false));
    closeButton.addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);
    searchButton.addEventListener('click', () => openDrawer(true));

    if (bottomSearch) {
      bottomSearch.addEventListener('click', (event) => {
        event.preventDefault();
        openDrawer(true);
      });
    }

    if (bottomMenu) {
      bottomMenu.addEventListener('click', (event) => {
        event.preventDefault();
        openDrawer(false);
      });
    }

    drawer.querySelectorAll('.mobile-menu-link, .mobile-menu-sublink').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDrawer();
    });
  }

  function buildDrawerMarkup() {
    const groups = menuItems
      .map((item) => {
        const active = isItemActive(item);
        const children = flattenMenuLinks(item);

        if (children.length === 0) {
          return `<a class="mobile-menu-link${active ? ' active' : ''}" href="${item.href}">${item.label}</a>`;
        }

        const childMarkup = children
          .map((child) => `<a class="mobile-menu-sublink" href="${child.href}">${child.label}</a>`)
          .join('');

        return `<div class="mobile-menu-group">
          <a class="mobile-menu-link group-link${active ? ' active' : ''}" href="${item.href}">${item.label}</a>
          <div class="mobile-menu-sublinks">${childMarkup}</div>
        </div>`;
      })
      .join('');

    return `<div class="nav-menu-overlay" aria-hidden="true"></div>
      <aside class="mobile-menu-panel" aria-label="Mobile menu">
        <div class="mobile-menu-head">
          <div class="mobile-menu-logo"><img class="brand-logo" src="${logoPath}" alt="PMTV Kenya"></div>
          <button class="mobile-close" type="button" aria-label="Close menu">${icons.close}</button>
        </div>
        <div class="mobile-menu-search">
          <input class="nav-search" type="text" placeholder="Search stories">
        </div>
        <div class="mobile-menu-links">${groups}</div>
        <div class="mobile-menu-cta">
          <a class="nav-cta" href="https://playmaster.co.ke/en/home" target="_blank" rel="noopener noreferrer"><span>Playmaster</span><span class="cta-icon" aria-hidden="true">${icons.external}</span></a>
        </div>
      </aside>`;
  }

  function buildMobileDockMarkup() {
    const dockItems = [
      { label: 'Home', href: homeHref, icon: icons.home, active: isActivePage(homeHref) },
      { label: 'News', href: 'news.html', icon: icons.news, active: isActivePage('news.html') },
      { label: 'Live', href: 'originals.html', icon: icons.live, active: isActivePage('originals.html'), extra: ' live' }
    ];

    const dockLinks = dockItems
      .map(
        (item) =>
          `<a class="mobile-dock-link${item.active ? ' active' : ''}${item.extra || ''}" href="${item.href}">${item.icon}<span>${item.label}</span></a>`
      )
      .join('');

    return `<nav class="mobile-dock" aria-label="Mobile quick navigation">
      ${dockLinks}
      <button class="mobile-dock-link search-trigger" type="button">${icons.search}<span>Search</span></button>
      <button class="mobile-dock-link menu-trigger" type="button">${icons.menu}<span>Menu</span></button>
    </nav>`;
  }

  function renderSharedFooter() {
    const sharedFooterMarkup = buildFooterMarkup();
    const existingFooter = document.querySelector('footer');
    const footerPlaceholder = document.querySelector('main .footer');

    if (existingFooter) {
      existingFooter.outerHTML = sharedFooterMarkup;
    } else if (footerPlaceholder) {
      footerPlaceholder.outerHTML = sharedFooterMarkup;
    } else {
      const main = document.querySelector('main');
      if (main) {
        main.insertAdjacentHTML('afterend', sharedFooterMarkup);
      } else {
        document.body.insertAdjacentHTML('beforeend', sharedFooterMarkup);
      }
    }
  }

  function buildFooterMarkup() {
    const socialLinks = socials
      .map(
        (social) =>
          `<a class="footer-social" href="${socialHrefs[social.label] || '#'}" target="_blank" rel="noopener noreferrer" aria-label="${social.label}" title="${social.label}">${social.svg}</a>`
      )
      .join('');

    const exploreLinks = menuItems.map((item) => `<a href="${item.href}">${item.label}</a>`).join('');

    return `<footer class="site-footer">
      <div class="site-footer-wrap">
        <div class="footer-spotlight">
          <div class="footer-spotlight-copy">
            <div class="footer-kicker">PMTV Kenya</div>
            <h2>Stories, culture, and live conversations shaped for a modern East African audience.</h2>
            <p>Independent digital reporting, entertainment, sport, fashion, and original content built to feel fast, visual, and premium across every screen.</p>
          </div>
          <div class="footer-spotlight-actions">
            <a class="footer-pill" href="contact.html">Send A Story Tip</a>
            <a class="footer-pill footer-pill-gold" href="https://playmaster.co.ke/en/home" target="_blank" rel="noopener noreferrer">Visit Playmaster</a>
          </div>
        </div>
        <div class="footer-main-grid">
          <div class="footer-panel">
            <img class="footer-brand-logo" src="${logoPath}" alt="PMTV Kenya">
            <div class="footer-brand-copy">Kenya's independent youth-driven digital media network covering news, entertainment, sports, lifestyle, fashion, and original storytelling with a sharper visual identity.</div>
            <div class="footer-info-chips">
              <span class="footer-chip">Nairobi, Kenya</span>
              <span class="footer-chip">Live Updates</span>
              <span class="footer-chip">Video First</span>
            </div>
            <div class="footer-socials-row">${socialLinks}</div>
          </div>
          <div class="footer-panel">
            <h4>Explore</h4>
            <div class="footer-links">${exploreLinks}</div>
          </div>
          <div class="footer-panel">
            <h4>Company</h4>
            <div class="footer-links">
              <a href="about.html">About PMTV Kenya</a>
              <a href="contact.html">Contact Us</a>
              <a href="contact.html">Advertise</a>
              <a href="originals.html">Originals</a>
              <a href="news.html">Latest Coverage</a>
            </div>
          </div>
          <div class="footer-panel">
            <h4>Connect</h4>
            <div class="footer-contact">
              <div class="footer-contact-card">
                <span class="footer-contact-label">Newsroom</span>
                <span class="footer-contact-copy">Reach the PMTV desk for story leads, interviews, and editorial opportunities.</span>
              </div>
              <div class="footer-contact-card">
                <span class="footer-contact-label">Partnerships</span>
                <span class="footer-contact-copy">For commercial partnerships, sponsorships, and creator campaigns, use the contact page.</span>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-bottom-bar">
          <span>Copyright <strong>PMTV Kenya 2026</strong>. All rights reserved.</span>
          <span>Nairobi, Kenya | Independent digital newsroom</span>
        </div>
      </div>
    </footer>`;
  }
});
