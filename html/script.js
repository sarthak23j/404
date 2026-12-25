(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const address = document.getElementById("requested-address");
  const host = document.getElementById("current-host");
  const copyButton = document.getElementById("copy-address");
  const backButton = document.getElementById("go-back");
  const hintButton = document.getElementById("hint-button");
  const hint = document.getElementById("hint");
  const toast = document.getElementById("toast");

  const currentUrl = window.location.href;
  address.textContent = `${window.location.host}${window.location.pathname}`;
  host.textContent = window.location.hostname
    ? window.location.hostname.toUpperCase()
    : "CR1T.DEV";

  const themeColors = {
    light: "#f5f1fa",
    dark: "#16121f",
  };

  function getActiveTheme() {
    const explicit = root.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") return explicit;
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme, persist = false) {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      themeToggle.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    // Keep browser chrome theme-color in sync with active theme
    const metaTheme = document.querySelectorAll('meta[name="theme-color"]');
    metaTheme.forEach((tag) => {
      if (!tag.hasAttribute("media")) {
        tag.setAttribute("content", themeColors[theme]);
      }
    });
    if (persist) {
      let dynamicMeta = document.querySelector('meta[name="theme-color"]:not([media])');
      if (!dynamicMeta) {
        dynamicMeta = document.createElement("meta");
        dynamicMeta.setAttribute("name", "theme-color");
        document.head.appendChild(dynamicMeta);
      }
      dynamicMeta.setAttribute("content", themeColors[theme]);
      try {
        localStorage.setItem("theme", theme);
      } catch {
        /* ignore storage errors */
      }
    }
  }

  applyTheme(getActiveTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = getActiveTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      showToast("Address copied. The moth says thanks!");
    } catch {
      showToast(
        "Couldn't copy automatically — you can copy the address from your browser bar."
      );
    }
  });

  backButton.addEventListener("click", () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      showToast(
        "No earlier page to return to. You're at the start of this little adventure."
      );
    }
  });

  const hints = [
    "A tiny typo can send a perfectly good URL on a very strange adventure.",
    "Check the subdomain spelling — even moths mix up their directions sometimes.",
    "If someone gave you this link, it might have moved. Ask them for a fresh one.",
    "This address doesn't have a page behind it (at least, not right now).",
  ];
  let hintIndex = 0;
  hintButton.addEventListener("click", () => {
    hint.textContent = hints[hintIndex];
    hintIndex = (hintIndex + 1) % hints.length;
  });
})();
