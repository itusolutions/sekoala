document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const headerNav = document.querySelector("header nav");
  const headerRow = headerNav && headerNav.parentElement;
  const hamburger = document.getElementById("hamburger-btn");
  const savedTheme = localStorage.getItem("sekoala-theme");
  const theme = savedTheme === "light" ? "light" : "dark";
  const themeControl = document.createElement("div");
  const themeButton = document.createElement("button");
  const themeIcon = document.createElement("i");

  const applyTheme = (nextTheme) => {
    body.dataset.theme = nextTheme;
    themeButton.setAttribute("aria-label", `Switch to ${nextTheme === "dark" ? "light" : "dark"} mode`);
    themeIcon.className = `fa-solid ${nextTheme === "dark" ? "fa-moon" : "fa-sun"}`;
    document.querySelectorAll("[data-theme-logo]").forEach((logo) => {
      logo.src = logo.dataset[`${nextTheme}Logo`];
    });
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      nextTheme === "dark" ? "#0f172a" : "#f8fafc"
    );
    document.querySelectorAll(".form-theme-option").forEach((option) => {
      option.setAttribute("aria-pressed", String(option.dataset.formTheme === nextTheme));
    });
  };

  themeControl.className = "site-theme-controls";
  themeControl.setAttribute("aria-label", "Appearance settings");
  themeButton.type = "button";
  themeButton.className = "theme-mode-toggle";
  themeIcon.setAttribute("aria-hidden", "true");
  themeButton.append(themeIcon);
  themeControl.append(themeButton);
  if (headerRow) headerRow.insertBefore(themeControl, hamburger || null);

  document.querySelectorAll("form.jotform-form, form#subscribe-form, form#unsubscribe-form").forEach((form) => {
    const formPanel = form.matches(".jotform-form") ? form.querySelector(".form-all") : form;
    if (!formPanel || formPanel.querySelector(".form-theme-control")) return;

    const formThemeControl = document.createElement("div");
    const formThemeLabel = document.createElement("span");
    const formThemeOptions = document.createElement("div");

    formThemeControl.className = "form-theme-control";
    formThemeLabel.className = "form-theme-label";
    formThemeLabel.textContent = "Form appearance";
    formThemeOptions.className = "form-theme-options";
    formThemeOptions.setAttribute("role", "group");
    formThemeOptions.setAttribute("aria-label", "Form color theme");

    ["light", "dark"].forEach((formTheme) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "form-theme-option";
      option.dataset.formTheme = formTheme;
      option.textContent = formTheme === "light" ? "Light" : "Dark";
      option.addEventListener("click", () => {
        localStorage.setItem("sekoala-theme", formTheme);
        applyTheme(formTheme);
      });
      formThemeOptions.append(option);
    });

    formThemeControl.append(formThemeLabel, formThemeOptions);
    formPanel.prepend(formThemeControl);
  });

  themeButton.addEventListener("click", () => {
    const nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("sekoala-theme", nextTheme);
    applyTheme(nextTheme);
  });
  applyTheme(theme);

  document.querySelectorAll("[data-theme-logo]").forEach((logo) => {
    logo.classList.add("rounded-full", "object-cover");
  });

  if (hamburger) {
    hamburger.innerHTML = '<i class="fa-light fa-bars-staggered" aria-hidden="true"></i>';
  }

  const iconForLink = (link) => {
    const href = link.getAttribute("href") || "";
    const title = link.querySelector(".mega-link-title");
    const label = (title ? title.textContent : link.textContent).trim();
    if (href.includes("projects/cisco-lab.html")) return "fa-network-wired";
    if (href.includes("projects/cybersecurity-lab.html")) return "fa-shield-halved";
    if (href.includes("projects/enterprise-network.html")) return "fa-diagram-project";
    if (href.includes("projects/incident-response.html")) return "fa-triangle-exclamation";
    if (href.includes("projects/linux-server.html")) return "fa-server";
    if (href.includes("projects/windows-server.html")) return "fa-computer";
    if (href.includes("projects/network-security.html")) return "fa-lock";
    if (href.includes("projects/troubleshooting.html")) return "fa-screwdriver-wrench";
    if (href.includes("projects/index.html")) return "fa-layer-group";
    if (href.includes("certificates/a+.html")) return "fa-laptop";
    if (href.includes("certificates/ccna.html")) return "fa-network-wired";
    if (href.includes("certificates/network+.html")) return "fa-ethernet";
    if (href.includes("certificates/security+.html")) return "fa-shield-halved";
    if (href.includes("certificates/server+.html")) return "fa-server";
    if (href.includes("certificates/index.html")) return "fa-certificate";
    if (label.includes("Certifications")) return "fa-certificate";
    if (label.includes("Projects")) return "fa-diagram-project";
    if (label.includes("TNSE")) return "fa-bolt";
    if (label === "IT-U") return "fa-code";
    if (label.includes("Sekoala")) return "fa-user";
    if (href.includes("about/")) return "fa-user";
    if (href.includes("projects/")) return "fa-diagram-project";
    if (href.includes("certificates/")) return "fa-certificate";
    if (href.includes("resume/")) return "fa-file-lines";
    if (href.includes("contact/") || href.includes("form/")) return "fa-envelope";
    if (href.includes("privacy") || href.includes("terms") || href.includes("cookie")) return "fa-shield-halved";
    return "fa-house";
  };

  document.querySelectorAll("header nav a, #mobile-menu a, header nav [data-mega-menu] > button").forEach((link) => {
    const icon = document.createElement("i");
    icon.className = `fa-solid ${iconForLink(link)} nav-link-icon`;
    icon.setAttribute("aria-hidden", "true");
    link.prepend(icon);
  });

  const iconForFooterLink = (link) => {
    const href = link.getAttribute("href") || "";
    const label = link.textContent.trim();
    if (href.startsWith("mailto:")) return "fa-envelope";
    if (href.startsWith("tel:")) return "fa-phone";
    if (href.includes("privacy")) return "fa-shield-halved";
    if (href.includes("terms")) return "fa-file-contract";
    if (href.includes("cookie")) return "fa-cookie-bite";
    if (href.includes("/projects/")) return "fa-diagram-project";
    if (href.includes("/about/")) return "fa-user";
    if (href.includes("/certificates/")) return "fa-certificate";
    if (href.includes("/resume/")) return "fa-file-lines";
    if (href.includes("tnse.co.za") || label.includes("TNSE")) return "fa-bolt";
    if (href.includes("it-u.co.za") || label === "IT-U") return "fa-laptop-code";
    return "fa-arrow-up-right-from-square";
  };

  document.querySelectorAll("footer a").forEach((link) => {
    if (link.querySelector("i, img")) return;
    const icon = document.createElement("i");
    icon.className = `fa-solid ${iconForFooterLink(link)} footer-link-icon`;
    icon.setAttribute("aria-hidden", "true");
    link.prepend(icon);
  });

  const iconForFooterText = (element) => {
    const text = element.textContent.trim();
    if (text.startsWith("1354/")) return "fa-location-dot";
    if (text.startsWith("+27")) return "fa-phone";
    if (text.includes("sekoalabopape@gmail.com")) return "fa-envelope";
    if (text.startsWith("Network Engineering") || text.startsWith("IT infrastructure")) return "fa-network-wired";
    if (text.startsWith("Get lab")) return "fa-bell";
    if (text.startsWith("We use essential cookies")) return "fa-cookie-bite";
    if (text.startsWith("\u00a9")) return "fa-copyright";
    if (text.startsWith("Building resilient")) return "fa-quote-left";
    if (text.startsWith("Subscribed")) return "fa-circle-check";
    return "fa-circle-info";
  };

  document.querySelectorAll("header a > span small, footer p, footer small").forEach((element) => {
    if (element.querySelector("i") || element.querySelector("a i")) return;
    const icon = document.createElement("i");
    icon.className = `fa-solid ${iconForFooterText(element)} footer-text-icon`;
    icon.setAttribute("aria-hidden", "true");
    element.prepend(icon);
  });
});
