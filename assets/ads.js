/**
 * ============================================================================
 * ADSTERRA CENTRAL AD MANAGER (Applies to homepage + EVERY article page)
 * ============================================================================
 * After your Cloudflare Pages site is approved in Adsterra Publisher Dashboard:
 *   1. Paste your script URLs / HTML snippets below.
 *   2. Commit & push this ONE file to GitHub -> every past & future article
 *      automatically loads your Adsterra ads (Social Bar, Popunder, Native, 300x250).
 */
(function initAdsterra() {
  const ADSTERRA_CONFIG = {
    // 1. Social Bar: paste ONLY the `src="..."` URL from Adsterra Social Bar code
    // Example: "//pl12345678.effectivegatecpm.com/aa/bb/cc/aabbccddeeff.js"
    socialBarScriptUrl: '',

    // 2. Popunder: paste ONLY the `src="..."` URL from Adsterra Popunder code
    popunderScriptUrl: '',

    // 3. Native Banner: paste the full HTML snippet (div + script) from Adsterra
    nativeBannerHtml: '',

    // 4. Sidebar 300x250 Banner: paste the full HTML snippet from Adsterra
    banner300x250Html: '',
  };

  function injectHeadScript(src) {
    if (!src) return;
    const s = document.createElement('script');
    s.type = 'text/javascript';
    s.src = src;
    s.async = true;
    document.head.appendChild(s);
  }

  function injectHtmlIntoSlots(selector, html) {
    if (!html) return;
    document.querySelectorAll(selector).forEach((container) => {
      const range = document.createRange();
      range.selectNode(container);
      const fragment = range.createContextualFragment(html);
      container.innerHTML = '';
      container.appendChild(fragment);
    });
  }

  injectHeadScript(ADSTERRA_CONFIG.socialBarScriptUrl);
  injectHeadScript(ADSTERRA_CONFIG.popunderScriptUrl);
  injectHtmlIntoSlots('[data-ad-slot="native-top"], [data-ad-slot="native-mid"]', ADSTERRA_CONFIG.nativeBannerHtml);
  injectHtmlIntoSlots('[data-ad-slot="banner-300x250"]', ADSTERRA_CONFIG.banner300x250Html);
})();
