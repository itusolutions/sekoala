document.addEventListener("DOMContentLoaded", () => {
  const currentUrl = new URL(window.location.href);
  const normalizePath = (path) => path.replace(/\/+$/, "") || "/";

  document.querySelectorAll("header nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;

    const linkUrl = new URL(href, currentUrl);
    if (linkUrl.origin === currentUrl.origin && normalizePath(linkUrl.pathname) === normalizePath(currentUrl.pathname)) {
      link.classList.add("text-sky-400", "font-semibold");
    }
  });
});
