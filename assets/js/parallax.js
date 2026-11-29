document.addEventListener("DOMContentLoaded", () => {
  const els = document.querySelectorAll("[data-parallax]");
  if (!els.length) return;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    els.forEach((el) => {
      const speed = parseFloat(el.getAttribute("data-parallax") || "0.2");
      el.style.transform = `translateY(${y * speed}px)`;
    });
  });
});
