(() => {
  const address = document.getElementById("requested-address");
  const host = document.getElementById("current-host");
  const copyButton = document.getElementById("copy-address");
  const backButton = document.getElementById("go-back");
  const hintButton = document.getElementById("hint-button");
  const hint = document.getElementById("hint");
  const toast = document.getElementById("toast");

  const currentUrl = window.location.href;
  address.textContent = `${window.location.host}${window.location.pathname}`;
  host.textContent = window.location.hostname.toUpperCase();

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
      showToast("Couldn't copy automatically — you can copy the address from your browser bar.");
    }
  });

  backButton.addEventListener("click", () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      showToast("No earlier page to return to. You're at the start of this little adventure.");
    }
  });

  const hints = [
    "A tiny typo can send a perfectly good URL on a very strange adventure.",
    "Check the subdomain spelling — even moths mix up their directions sometimes.",
    "If someone gave you this link, it might have moved. Ask them for a fresh one.",
    "This address doesn't have a page behind it (at least, not right now)."
  ];
  let hintIndex = 0;
  hintButton.addEventListener("click", () => {
    hint.textContent = hints[hintIndex];
    hintIndex = (hintIndex + 1) % hints.length;
  });
})();
