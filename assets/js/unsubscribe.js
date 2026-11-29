document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("unsubscribe-btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const msg = document.getElementById("unsubscribe-msg");
    if (msg) msg.classList.remove("hidden");
  });
});
