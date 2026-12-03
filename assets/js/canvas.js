document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("main .site-page-hero").forEach((hero) => {
    let canvas = hero.querySelector(".network-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "network-canvas";
      canvas.setAttribute("aria-hidden", "true");
      hero.prepend(canvas);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const nodes = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.6,
      vy: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.6
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      nodes.forEach((n, i) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        ctx.fillStyle = "rgba(56, 189, 248, 0.7)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = n.x - nodes[j].x;
          const dy = n.y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.22 * (1 - dist / 130)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      });
      if (!prefersReducedMotion) requestAnimationFrame(draw);
    };
    window.addEventListener("resize", () => {
      resize();
      if (prefersReducedMotion) draw();
    });
    draw();
  });
});
