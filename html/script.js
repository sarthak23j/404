(() => {
  "use strict";

  // Safely display the requested hostname via textContent (no HTML injection).
  const hostMeta = document.getElementById("host-meta");
  const hostValue = document.getElementById("host-value");
  const hostname = window.location.hostname;

  if (hostMeta && hostValue && hostname) {
    hostValue.textContent = hostname;
    hostValue.title = hostname;
    hostMeta.hidden = false;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  // Subtle pointer-following ambient glow on devices with a fine pointer.
  const pointerGlow = document.getElementById("pointer-glow");
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

  if (pointerGlow && hasFinePointer) {
    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        pointerGlow.style.opacity = "1";

        if (rafId === null) {
          rafId = window.requestAnimationFrame(() => {
            pointerGlow.style.transform = `translate3d(${targetX - 180}px, ${targetY - 180}px, 0)`;
            rafId = null;
          });
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      pointerGlow.style.opacity = "0";
    });
  }

  // Occasional, restrained glitch pulse on the 404 heading.
  const errorCode = document.getElementById("error-code");
  if (errorCode) {
    const triggerGlitch = () => {
      if (document.hidden) return;
      errorCode.classList.remove("is-glitching");
      void errorCode.offsetWidth;
      errorCode.classList.add("is-glitching");
    };

    const scheduleNext = () => {
      const delay = 4200 + Math.random() * 4800;
      window.setTimeout(() => {
        triggerGlitch();
        scheduleNext();
      }, delay);
    };

    window.setTimeout(triggerGlitch, 1200);
    scheduleNext();
  }
})();
