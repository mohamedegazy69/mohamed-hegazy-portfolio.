(() => {
  const root = document.documentElement;
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const themeToggle = document.getElementById("themeToggle");
  const yearNode = document.getElementById("year");

  const storageKey = "mohamed-eid-theme";

  const updateThemeButton = (theme) => {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector(".icon");
    const text = themeToggle.querySelector(".text");
    const darkMode = theme === "dark";

    themeToggle.setAttribute("aria-pressed", darkMode ? "true" : "false");
    themeToggle.setAttribute(
      "aria-label",
      darkMode ? "Switch to light mode" : "Switch to dark mode"
    );

    if (icon) {
      icon.textContent = darkMode ? "SUN" : "MOON";
    }

    if (text) {
      text.textContent = darkMode ? "Light" : "Dark";
    }
  };

  const preferredTheme = () => {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") {
      return saved;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    localStorage.setItem(storageKey, theme);
    updateThemeButton(theme);
  };

  applyTheme(preferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("#navLinks a[href]").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("/").pop().toLowerCase();
    const active = href === currentPage;
    link.classList.toggle("is-active", active);

    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }
})();
