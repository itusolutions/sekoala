document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = carousel.querySelectorAll("[data-slide]");
    if (!slides.length) return;

    let idx = 0;
    const show = (n) => {
      slides.forEach((s, i) => s.classList.toggle("hidden", i !== n));
    };
    const next = () => {
      idx = (idx + 1) % slides.length;
      show(idx);
    };

    show(idx);
    carousel.querySelector("[data-prev]")?.addEventListener("click", () => {
      idx = (idx - 1 + slides.length) % slides.length;
      show(idx);
    });
    carousel.querySelector("[data-next]")?.addEventListener("click", next);

    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let intervalId = null;
    const stopAutoplay = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };
    const startAutoplay = () => {
      if (intervalId === null && !document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
        intervalId = window.setInterval(next, 5000);
      }
    };

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget)) startAutoplay();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });
    startAutoplay();
  });
});
