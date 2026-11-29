document.addEventListener("DOMContentLoaded", () => {
  const wrappers = [...document.querySelectorAll("[data-mega-menu]")];

  const closeMenus = () => {
    wrappers.forEach((wrapper) => {
      wrapper.removeAttribute("data-open");
      const button = wrapper.querySelector("button");
      if (button) button.setAttribute("aria-expanded", "false");
    });
  };

  wrappers.forEach((wrapper) => {
    const btn = wrapper.querySelector("button");
    const panel = wrapper.querySelector(".mega-panel");
    if (!btn || !panel) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = wrapper.dataset.open === "true";
      closeMenus();
      if (!isOpen) {
        wrapper.dataset.open = "true";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!wrappers.some((wrapper) => wrapper.contains(event.target))) closeMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenus();
  });
});
