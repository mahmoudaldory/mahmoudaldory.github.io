(() => {
  const root = document.documentElement;
  const body = document.body;
  const theme = localStorage.getItem("portfolio-theme") || "dark";
  const lang = localStorage.getItem("portfolio-lang") || "ar";
  const setTheme = value => {
    body.classList.toggle("light-mode", value === "light");
    localStorage.setItem("portfolio-theme", value);
    document.querySelectorAll("[data-theme-toggle]").forEach(b => b.textContent = value === "light" ? "☾" : "☀");
  };
  const setLang = value => {
    root.lang = value;
    root.dir = value === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-ar][data-en]").forEach(el => el.textContent = el.dataset[value]);
    document.querySelectorAll("[data-placeholder-ar]").forEach(el => el.placeholder = el.dataset["placeholder-" + value]);
    document.querySelectorAll("[data-lang-toggle]").forEach(b => b.textContent = value === "ar" ? "EN" : "عربي");
    document.title = value === "ar" ? (document.body.dataset.titleAr || "محمود عثمان | مطور مواقع وبرامج وألعاب") : (document.body.dataset.titleEn || "Mahmoud Othman | Developer");
    localStorage.setItem("portfolio-lang", value);
  };
  // Use a per-game visual placeholder whenever its image is missing or renamed.
  document.querySelectorAll(".project-image[data-fallback-title]").forEach(img => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "true";
      const title = (img.dataset.fallbackTitle || "Game").replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
      const icon = img.dataset.fallbackIcon || "🎮";
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="520" viewBox="0 0 900 520"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#182b59"/><stop offset="1" stop-color="#713f8f"/></linearGradient></defs><rect width="900" height="520" fill="url(#g)"/><circle cx="450" cy="205" r="130" fill="#ffffff" fill-opacity=".10"/><text x="450" y="245" text-anchor="middle" font-size="150">' + icon + '</text><text x="450" y="420" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="42" font-weight="700">' + title + '</text></svg>';
      img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    }, { once: true });
  });
  setTheme(theme); setLang(lang);
  document.querySelectorAll("[data-theme-toggle]").forEach(b => b.addEventListener("click", () => setTheme(body.classList.contains("light-mode") ? "dark" : "light")));
  document.querySelectorAll("[data-lang-toggle]").forEach(b => b.addEventListener("click", () => setLang(root.lang === "ar" ? "en" : "ar")));
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
  document.querySelectorAll(".search-input").forEach(input => input.addEventListener("input", () => {
    const q = input.value.trim().toLocaleLowerCase();
    const cards = document.querySelectorAll("[data-search-card]");
    let visible = 0;
    cards.forEach(card => { const show = card.textContent.toLocaleLowerCase().includes(q); card.hidden = !show; if (show) visible++; });
    const empty = document.querySelector("[data-no-results]");
    if (empty) empty.hidden = visible !== 0;
  }));
})();