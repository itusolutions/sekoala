document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;
  document.querySelectorAll("header nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href && currentPath.endsWith(href.replace(/^(\.\.\/)+/, ""))) {
      link.classList.add("text-sky-400", "font-semibold");
    }
  });
});
