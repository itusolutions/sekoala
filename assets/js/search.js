document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("project-search");
  const cards = document.querySelectorAll("[data-searchable]");
  if (!input || !cards.length) return;
  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.classList.toggle("hidden", q !== "" && !text.includes(q));
    });
  });
});
