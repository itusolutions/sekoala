document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("typed-role");
  if (!target) return;
  const phrases = [
    "IT Professional & Web Developer",
    "Networking & Systems Support",
    "CompTIA & Cisco Certified",
    "Responsive Web Development"
  ];
  let pIdx = 0, cIdx = 0, deleting = false;
  const tick = () => {
    const current = phrases[pIdx];
    target.textContent = current.substring(0, cIdx);
    if (!deleting && cIdx < current.length) {
      cIdx++;
      setTimeout(tick, 65);
    } else if (deleting && cIdx > 0) {
      cIdx--;
      setTimeout(tick, 35);
    } else {
      deleting = !deleting;
      if (!deleting) pIdx = (pIdx + 1) % phrases.length;
      setTimeout(tick, deleting ? 1500 : 300);
    }
  };
  tick();
});
