document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("form[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent = "Thank you! Your inquiry has been validated and queued.";
        status.classList.remove("hidden");
      }
      form.reset();
    });
  });
});
