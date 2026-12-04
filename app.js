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