document.addEventListener("DOMContentLoaded", () => {
  const buttons = [...document.querySelectorAll("[data-accordion-btn]")];

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      buttons.forEach((otherButton) => {
        const contentId = otherButton.getAttribute("data-accordion-btn");
        const content = contentId && document.getElementById(contentId);
        if (!content) return;
        const shouldExpand = otherButton === btn && !isExpanded;
        otherButton.setAttribute("aria-expanded", String(shouldExpand));
        content.classList.toggle("hidden", !shouldExpand);
      });
    });
  });
});
