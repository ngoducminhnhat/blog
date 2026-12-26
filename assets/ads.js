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
})();
