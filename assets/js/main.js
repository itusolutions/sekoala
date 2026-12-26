document.addEventListener("DOMContentLoaded", () => {
  console.info("Sekoala Portfolio initialized.");

  const scrollElements = Array.from(document.querySelectorAll(".scroll-anim"));
  let previousScrollY = window.scrollY;
  let scrollDirection = "down";

  const reverseAnimation = (name) => ({
    "fade-left": "fade-right",
    "fade-right": "fade-left",
    "fade-up": "fade-down",
    "fade-down": "fade-up",
    "middle-in": "middle-out",
    "middle-out": "middle-in",
  }[name] || name);

  const setScrollRun = (element, state) => {
    const requested = element.dataset.anim || "fade-up";
    const active = scrollDirection === "up" ? reverseAnimation(requested) : requested;
    element.dataset.run = `${active}-${state}`;
  };

  scrollElements.forEach((element) => {
    const delay = Number.parseInt(element.dataset.delay || "0", 10);
    element.style.setProperty("--scroll-delay", `${Number.isFinite(delay) ? delay : 0}ms`);
  });

  const updateScrollDirection = () => {
    const currentScrollY = window.scrollY;
    if (Math.abs(currentScrollY - previousScrollY) > 4) {
      scrollDirection = currentScrollY > previousScrollY ? "down" : "up";
      previousScrollY = currentScrollY;
    }
  };

  window.addEventListener("scroll", updateScrollDirection, { passive: true });

  if ("IntersectionObserver" in window) {
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const element = entry.target;

        if (entry.isIntersecting) {
          element.classList.remove("is-exiting");
          setScrollRun(element, "in");
          requestAnimationFrame(() => element.classList.add("is-visible"));
          element.dataset.wasVisible = "true";
        } else if (element.dataset.wasVisible === "true") {
          element.classList.remove("is-visible");
          setScrollRun(element, "out");
          element.classList.add("is-exiting");
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    });

    scrollElements.forEach((element) => scrollObserver.observe(element));
  } else {
    scrollElements.forEach((element) => {
      setScrollRun(element, "in");
      element.classList.add("is-visible");
    });
  }

  const countCounters = document.querySelectorAll("[data-count-selector]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  countCounters.forEach((counter) => {
    const directory = counter.closest(".project-directory, .certification-directory");
    const selector = counter.dataset.countSelector;
    if (!directory || !selector) return;

    const target = directory.querySelectorAll(selector).length;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      counter.textContent = String(target);
      return;
    }

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);

        const startTime = performance.now();
        const duration = 1000;
        const updateCount = (timestamp) => {
          const progress = Math.min((timestamp - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          counter.textContent = String(Math.round(target * easedProgress));
          if (progress < 1) requestAnimationFrame(updateCount);
        };

        counter.textContent = "0";
        requestAnimationFrame(updateCount);
      });
    }, { threshold: 0.6 });

    counterObserver.observe(counter);
  });

  const main = document.querySelector("main");
  const pageTitle = main && main.querySelector("h1");
  if (pageTitle) {
    const hero =
      pageTitle.closest("header") ||
      pageTitle.closest('[class*="bg-gradient"]') ||
      pageTitle.closest("section") ||
      pageTitle.parentElement;

    if (hero && hero !== main) hero.classList.add("site-page-hero");
  }

  const consentCookie = document.cookie
    .split(";")
    .some((cookie) => cookie.trim().startsWith("cookie_consent="));
  const banner = document.createElement("aside");
  banner.className = "cookie-consent";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-modal", "false");
  banner.setAttribute("aria-labelledby", "cookie-consent-title");
  banner.setAttribute("aria-describedby", "cookie-consent-description");
  banner.innerHTML = `
    <h2 id="cookie-consent-title">Cookie preferences</h2>
    <p id="cookie-consent-description">Necessary storage supports site features such as your display preference. Choose whether to allow all cookies or only necessary cookies. Read our <a href="/legal/cookie-policy/index.html">Cookie Policy</a>.</p>
    <div class="cookie-consent-actions">
      <button type="button" data-cookie-choice="all">Accept all</button>
      <button type="button" data-cookie-choice="essential">Only necessary</button>
    </div>
  `;

  const closeBanner = (choice) => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `cookie_consent=${choice}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
    banner.remove();
  };

  banner.querySelectorAll("[data-cookie-choice]").forEach((button) => {
    button.addEventListener("click", () => closeBanner(button.dataset.cookieChoice));
  });

  if (!consentCookie) document.body.append(banner);

  const settingsButton = document.querySelector("[data-cookie-open]");
  if (settingsButton) {
    settingsButton.addEventListener("click", () => {
      if (!document.body.contains(banner)) document.body.append(banner);
      banner.querySelector("[data-cookie-choice]")?.focus();
    });
  }
});
