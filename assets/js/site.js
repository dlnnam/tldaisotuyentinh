(function () {
  const STORAGE_KEY = "la-theme";
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  }

  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });
  }

  const tocContainer = document.getElementById("auto-toc");
  const articleBody = document.getElementById("lesson-content");
  if (tocContainer && articleBody) {
    const headings = articleBody.querySelectorAll("h2, h3");
    if (headings.length === 0) {
      const tocCard = tocContainer.closest(".lesson-toc");
      if (tocCard) tocCard.style.display = "none";
    } else {
      const frag = document.createDocumentFragment();
      headings.forEach(function (h, idx) {
        if (!h.id) h.id = "section-" + (idx + 1);
        const a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent;
        if (h.tagName === "H3") a.className = "toc-h3";
        frag.appendChild(a);
      });
      tocContainer.appendChild(frag);
    }
  }

  const searchInput = document.getElementById("lesson-search");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const q = searchInput.value.trim().toLowerCase();
      const chapters = document.querySelectorAll(".chapter-item");
      chapters.forEach(function (ch) {
        const chText = ch.dataset.chapterTitle.toLowerCase();
        const items = ch.querySelectorAll(".lesson-list li");
        let anyMatch = false;
        items.forEach(function (li) {
          const match = !q || li.textContent.toLowerCase().includes(q) || chText.includes(q);
          li.style.display = match ? "" : "none";
          if (match) anyMatch = true;
        });
        ch.style.display = anyMatch ? "" : "none";
        if (q) ch.open = anyMatch;
      });
    });
  }
})();
