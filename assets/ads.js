/**
 * ============================================================================
 * ADSTERRA CENTRAL AD MANAGER (Applies to homepage + EVERY article page)
 * ============================================================================
 * Manages: Popunder, Social Bar, Native Banner, and Sidebar 300x250 Banner.
 * Edit & push this ONE file to update ads across every past & future article.
 */
(function initAdsterra() {
  const ADSTERRA = {
    popunderSrc: 'https://afders.org/1/5538f27394562e0c9cb26c6a239e7a21',
    socialBarSrc: 'https://bicea.org/14/0d2303eeb580fcb6cfbe5f4f4b31f71c',
    nativeBannerSrc: 'https://bicea.org/21/c9df23c488c7514b0a6d048a497b196b',
    nativeContainerId: 'container-c9df23c488c7514b0a6d048a497b196b',
    banner300x250Key: 'a1586d4a76d13d3781204120268eb270',
    banner300x250Src: 'https://bicea.org/22/a1586d4a76d13d3781204120268eb270',
    smartlinkUrl: 'https://arwf.org/4/8a6d6ec81b704d0de8791735baf5607e',
  };

  function appendHeadScript(src) {
    if (!src) return;
    const s = document.createElement('script');
    s.type = 'text/javascript';
    s.setAttribute('data-cfasync', 'false');
    s.src = src;
    s.async = true;
    document.head.appendChild(s);
  }

  // 1. Popunder + Social Bar (global head scripts)
  appendHeadScript(ADSTERRA.popunderSrc);
  appendHeadScript(ADSTERRA.socialBarSrc);

  // 2. Native Banner (prefer mid-article slot on article pages, fallback to top slot on homepage)
  const nativeSlot =
    document.querySelector('[data-ad-slot="native-mid"]') ||
    document.querySelector('[data-ad-slot="native-top"]');
  if (nativeSlot && ADSTERRA.nativeBannerSrc) {
    const container = document.createElement('div');
    container.id = ADSTERRA.nativeContainerId;
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = ADSTERRA.nativeBannerSrc;
    nativeSlot.innerHTML = '';
    nativeSlot.appendChild(script);
    nativeSlot.appendChild(container);
  }

  // 3. Sidebar 300x250 Banner (set window.atOptions BEFORE appending invoke script inside the slot)
  const bannerSlot = document.querySelector('[data-ad-slot="banner-300x250"]');
  if (bannerSlot && ADSTERRA.banner300x250Src) {
    window.atOptions = {
      key: ADSTERRA.banner300x250Key,
      format: 'iframe',
      height: 250,
      width: 300,
      params: {},
    };
    const bannerScript = document.createElement('script');
    bannerScript.type = 'text/javascript';
    bannerScript.setAttribute('data-cfasync', 'false');
    bannerScript.src = ADSTERRA.banner300x250Src;
    bannerSlot.innerHTML = '';
    bannerSlot.appendChild(bannerScript);
  }

  // 4. Smartlink CTA Button (appended cleanly at bottom of every article + sidebar)
  if (ADSTERRA.smartlinkUrl) {
    const createSmartlinkBtn = (label) => {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'margin:24px 0 8px; text-align:center;';
      const a = document.createElement('a');
      a.href = ADSTERRA.smartlinkUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer sponsored';
      a.textContent = label;
      a.style.cssText =
        'display:inline-block;padding:12px 22px;border-radius:10px;background:#2563eb;color:#ffffff;font-weight:700;font-size:0.95rem;text-decoration:none;box-shadow:0 2px 8px rgba(37,99,235,0.25);';
      wrap.appendChild(a);
      return wrap;
    };

    const articleContent = document.querySelector('.article-content');
    if (articleContent) {
      articleContent.appendChild(createSmartlinkBtn('Explore More Viral Stories & Deals →'));
    }

    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      const box = document.createElement('div');
      box.className = 'widget';
      box.innerHTML = '<h3 class="widget-title">Featured Picks</h3>';
      box.appendChild(createSmartlinkBtn('Discover Trending Offers →'));
      sidebar.appendChild(box);
    }
  }

  // 5. Auto-render "Trending Next" related articles at bottom of every article page
  const articleCard = document.querySelector('.article-card');
  if (articleCard && !document.getElementById('related-posts-section')) {
    fetch('../posts.json?t=' + Math.floor(Date.now() / 300000))
      .then((res) => (res.ok ? res.json() : []))
      .then((posts) => {
        if (!Array.isArray(posts) || posts.length === 0) return;
        const currentPath = window.location.pathname;
        const others = posts
          .filter((p) => p && p.slug && !currentPath.endsWith('/' + p.slug + '.html'))
          .slice(0, 3);
        if (others.length === 0) return;

        const escapeHtml = (str) =>
          String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

        const sec = document.createElement('section');
        sec.id = 'related-posts-section';
        sec.className = 'related-section';
        sec.innerHTML =
          '<h3 class="related-heading">Trending Next on PulseDaily</h3>' +
          '<div class="related-grid">' +
          others
            .map(
              (p) =>
                '<a class="related-card" href="./' +
                encodeURIComponent(p.slug) +
                '.html">' +
                '<img src="../images/' +
                encodeURIComponent(p.slug) +
                '.png" alt="' +
                escapeHtml(p.title) +
                '" loading="lazy" />' +
                '<div class="related-card-body">' +
                '<span class="related-card-cat">' +
                escapeHtml(p.category || 'Trending') +
                '</span>' +
                '<h4 class="related-card-title">' +
                escapeHtml(p.title) +
                '</h4>' +
                '</div>' +
                '</a>'
            )
            .join('') +
          '</div>';
        articleCard.appendChild(sec);
      })
      .catch(() => {});
  }
})();
