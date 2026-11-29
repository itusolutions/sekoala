document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = carousel.querySelectorAll("[data-slide]");
    let idx = 0;
    const show = (n) => {
      slides.forEach((s, i) => s.classList.toggle("hidden", i !== n));
    };
    carousel.querySelector("[data-prev]")?.addEventListener("click", () => {
      idx = (idx - 1 + slides.length) % slides.length;
      show(idx);
    });
    carousel.querySelector("[data-next]")?.addEventListener("click", () => {
      idx = (idx + 1) % slides.length;
      show(idx);
    });
  });
});
