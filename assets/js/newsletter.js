document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletter-form");
  const status = document.getElementById("newsletter-status");
  if (!form || !status) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "Subscribed to Sekoala Security Briefings.";
    status.classList.remove("hidden");
    form.reset();
  });
});
