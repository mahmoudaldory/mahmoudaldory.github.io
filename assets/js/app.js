(() => {
    const root = document.documentElement;
    const body = document.body;
    const items = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.items) || [];
  
    let currentLang = localStorage.getItem("portfolio-lang") || "ar";
    let currentTheme = localStorage.getItem("portfolio-theme") || "dark";
  
    const makeFallbackSvg = (title, icon) => {
      const safeTitle = (title || "Project").replace(/[&<>"]/g, ch =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])
      );
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="520" viewBox="0 0 900 520">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#182b59"/><stop offset="1" stop-color="#713f8f"/>
        </linearGradient></defs>
        <rect width="900" height="520" fill="url(#g)"/>
        <circle cx="450" cy="205" r="130" fill="#ffffff" fill-opacity=".10"/>
        <text x="450" y="245" text-anchor="middle" font-size="140">${icon || "💻"}</text>
        <text x="450" y="420" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="40" font-weight="700">${safeTitle}</text>
      </svg>`;
      return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    };
  
    const applyFallbacks = () => {
      document.querySelectorAll("img[data-fallback-title]").forEach(img => {
        img.addEventListener(
          "error",
          () => {
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = "true";
            img.src = makeFallbackSvg(img.dataset.fallbackTitle, img.dataset.fallbackIcon);
          },
          { once: true }
        );
      });
    };
  
    const buildCardHtml = item => {
      const title = currentLang === "ar" ? item.titleAr : item.titleEn;
      const desc = currentLang === "ar" ? item.descAr : item.descEn;
      const tagsHtml = (item.tags || []).map(t => `<span>${t}</span>`).join("");
      const isExternal = item.url && /^https?:\/\//.test(item.url);
      const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
  
      let actionHtml = "";
      if (item.status === "ready" && item.url) {
        const label =
          item.category === "websites"
            ? currentLang === "ar" ? "زيارة الموقع ↗" : "Visit site ↗"
            : currentLang === "ar" ? "فتح / تحميل ↗" : "Open / Download ↗";
        actionHtml = `<a class="small-link" href="${item.url}"${targetAttr}>${label}</a>`;
      } else {
        const label = currentLang === "ar" ? "قريبًا" : "Coming soon";
        actionHtml = `<span class="small-link is-disabled">${label}</span>`;
      }
  
      return `
        <article class="project-card" data-search-card data-category="${item.category}">
          <img class="project-image" src="${item.image}" alt="${title}" data-fallback-title="${title}" data-fallback-icon="${item.icon}">
          <div class="project-body">
            <h2>${item.icon} ${title}</h2>
            <p>${desc}</p>
            <div class="project-tags">${tagsHtml}</div>
            <div class="project-actions">${actionHtml}</div>
          </div>
        </article>
      `;
    };
  
    const grid = document.querySelector("[data-projects-grid]");
    const searchInput = document.querySelector(".search-input");
    const tabButtons = document.querySelectorAll("[data-software-tabs] .tab-btn");
  
    const getInitialFilter = () => {
      if (!grid) return "all";
      const base = grid.dataset.category || "all";
      if (base === "software") {
        const tab = new URLSearchParams(window.location.search).get("tab");
        if (tab === "desktop" || tab === "mobile") return tab;
        return "software";
      }
      return base;
    };
  
    let activeFilter = getInitialFilter();
  
    const updateActiveTabUi = () => {
      if (!tabButtons.length) return;
      tabButtons.forEach(btn => {
        const match =
          (activeFilter === "software" && btn.dataset.tab === "all") ||
          btn.dataset.tab === activeFilter;
        btn.classList.toggle("active", match);
      });
    };
  
    const renderGrid = () => {
      if (!grid) return;
      const q = (searchInput ? searchInput.value : "").trim().toLocaleLowerCase();
  
      const filtered = items.filter(item => {
        const matchCat =
          activeFilter === "all" ||
          (activeFilter === "software" && (item.category === "desktop" || item.category === "mobile")) ||
          item.category === activeFilter;
        if (!matchCat) return false;
        if (!q) return true;
        const haystack = [
          item.titleAr,
          item.titleEn,
          item.descAr,
          item.descEn,
          ...(item.tags || [])
        ]
          .join(" ")
          .toLocaleLowerCase();
        return haystack.includes(q);
      });
  
      if (!filtered.length) {
        const msg = currentLang === "ar" ? "مفيش نتائج مطابقة للبحث." : "No matching results.";
        grid.innerHTML = `<div class="empty-note">${msg}</div>`;
      } else {
        grid.innerHTML = filtered.map(buildCardHtml).join("");
        applyFallbacks();
      }
    };
  
    const setTheme = value => {
      currentTheme = value;
      body.classList.toggle("light-mode", value === "light");
      localStorage.setItem("portfolio-theme", value);
      document.querySelectorAll("[data-theme-toggle]").forEach(b => {
        b.textContent = value === "light" ? "☾" : "☀";
      });
    };
  
    const setLang = value => {
      currentLang = value;
      root.lang = value;
      root.dir = value === "ar" ? "rtl" : "ltr";
      document.querySelectorAll("[data-ar][data-en]").forEach(el => {
        el.textContent = el.dataset[value];
      });
      document.querySelectorAll("[data-placeholder-ar]").forEach(el => {
        el.placeholder = el.dataset["placeholder-" + value];
      });
      document.querySelectorAll("[data-alt-ar]").forEach(el => {
        el.alt = el.dataset["alt-" + value];
      });
      document.querySelectorAll("[data-lang-toggle]").forEach(b => {
        b.textContent = value === "ar" ? "EN" : "عربي";
      });
      document.title =
        value === "ar"
          ? document.body.dataset.titleAr || "محمود عثمان | مطور أنظمة وبرمجيات وألعاب"
          : document.body.dataset.titleEn || "Mahmoud Othman | Software & Systems Developer";
      localStorage.setItem("portfolio-lang", value);
      renderGrid();
    };
  
    setTheme(currentTheme);
    setLang(currentLang);
    updateActiveTabUi();
    applyFallbacks();
  
    document.querySelectorAll("[data-theme-toggle]").forEach(b =>
      b.addEventListener("click", () => setTheme(body.classList.contains("light-mode") ? "dark" : "light"))
    );
    document.querySelectorAll("[data-lang-toggle]").forEach(b =>
      b.addEventListener("click", () => setLang(root.lang === "ar" ? "en" : "ar"))
    );
  
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
  
    if (searchInput) searchInput.addEventListener("input", renderGrid);
  
    tabButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.tab === "all" ? "software" : btn.dataset.tab;
        updateActiveTabUi();
        renderGrid();
      });
    });
  })();