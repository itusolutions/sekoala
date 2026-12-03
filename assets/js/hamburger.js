document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("hamburger-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  const iconPath = btn.querySelector("svg path");
  const barsPath = "M4 6h16M4 12h16M4 18h16";
  const closePath = "M6 6l12 12M18 6L6 18";
  const setMenuOpen = (isOpen) => {
    btn.setAttribute("aria-expanded", String(isOpen));
    menu.classList.toggle("hidden", !isOpen);
    if (iconPath) iconPath.setAttribute("d", isOpen ? closePath : barsPath);
  };

  setMenuOpen(btn.getAttribute("aria-expanded") === "true");
  btn.addEventListener("click", () => {
    setMenuOpen(btn.getAttribute("aria-expanded") !== "true");
  });
});
