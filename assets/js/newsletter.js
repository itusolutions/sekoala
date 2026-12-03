document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#newsletter-form, #newsletterForm").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      window.location.href = "https://www.sekoala.co.za/form/subscribe-form/index.html";
    });
  });

  const subscribeForm = document.getElementById("subscribe-form");
  const status = document.getElementById("subscribe-status");
  if (subscribeForm && status) {
    subscribeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      status.textContent = "Your details were not sent because newsletter signup is not connected yet.";
      status.classList.remove("hidden");
    });
  }

  const unsubscribeForm = document.getElementById("unsubscribe-form");
  const unsubscribeStatus = document.getElementById("unsubscribe-status");
  if (unsubscribeForm && unsubscribeStatus) {
    unsubscribeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      unsubscribeStatus.textContent = "Your request was not sent because newsletter management is not connected yet.";
      unsubscribeStatus.classList.remove("hidden");
    });
  }
});
