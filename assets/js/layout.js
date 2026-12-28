(() => {
    const data = window.PORTFOLIO_DATA || {};
    const banner = data.banner || {
      image: "images/hero-banner.jpg",
      altAr: "بانر الموقع",
      altEn: "Site Banner"
    };
  
    const renderHeader = (activeKey = "") => {
      const navItems = [
        { key: "home", href: "index.html", ar: "الرئيسية", en: "Home" },
        { key: "desktop", href: "software.html?tab=desktop", ar: "برامج الكمبيوتر", en: "Desktop Apps" },
        { key: "mobile", href: "software.html?tab=mobile", ar: "برامج الموبايل", en: "Mobile Apps" },
        { key: "games", href: "games.html", ar: "الألعاب", en: "Games" },
        { key: "mobile-games", href: "mobile-games.html", ar: "ألعاب الموبايل", en: "Mobile Games" },
        { key: "websites", href: "websites.html", ar: "المواقع", en: "Websites" }
      ];
  
      const linksHtml = navItems
        .map(
          n =>
            `<a class="${n.key === activeKey ? "active" : ""}" href="${n.href}" data-ar="${n.ar}" data-en="${n.en}">${n.ar}</a>`
        )
        .join("");
  
      return `
        <header class="topbar" id="top">
          <a class="brand" href="index.html">
            <span class="brand-mark">M</span>
            <span>MAHMOUD<span class="brand-dot">.</span></span>
          </a>
          <button class="menu-toggle" aria-label="فتح القائمة" aria-expanded="false">☰</button>
          <nav class="nav-links">${linksHtml}</nav>
          <div class="nav-actions">
            <button class="icon-btn" data-theme-toggle aria-label="تغيير الوضع">◐</button>
            <button class="lang-btn" data-lang-toggle>EN</button>
          </div>
        </header>
        <div class="site-banner-wrap">
          <img class="site-banner-img" src="${banner.image}" alt="${banner.altAr}" data-alt-ar="${banner.altAr}" data-alt-en="${banner.altEn}" data-fallback-title="MAHMOUD OTHMAN" data-fallback-icon="⚡">
        </div>
      `;
    };
  
    const renderFooter = () => `
      <footer class="footer">
        <a class="brand" href="index.html">
          <span class="brand-mark">M</span>
          <span>MAHMOUD<span class="brand-dot">.</span></span>
        </a>
        <p data-ar="© 2026 محمود عثمان — أنظمة ويب، برمجيات وألعاب" data-en="© 2026 Mahmoud Othman — Web, Software & Games">© 2026 محمود عثمان — أنظمة ويب، برمجيات وألعاب</p>
        <a href="#top" data-ar="للأعلى ↑" data-en="Back to top ↑">للأعلى ↑</a>
      </footer>
    `;
  
    document.querySelectorAll("[data-layout-header]").forEach(el => {
      el.outerHTML = renderHeader(el.dataset.layoutHeader);
    });
    document.querySelectorAll("[data-layout-footer]").forEach(el => {
      el.outerHTML = renderFooter();
    });
  })();