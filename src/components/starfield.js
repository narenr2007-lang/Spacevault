// ═══════════════════════════════════════════
// CosmosVault — Animated Canvas Starfield
// ═══════════════════════════════════════════

let animationId = null;

export function initStarfield() {
  const canvas = document.getElementById('starfield-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let stars = [];
  let shootingStars = [];
  const STAR_COUNT = 400;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.3,
        opacity: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        color: getStarColor()
      });
    }
  }

  function getStarColor() {
    const colors = [
      '255, 255, 255',     // white
      '200, 220, 255',     // blue-white
      '255, 240, 220',     // warm white
      '180, 200, 255',     // light blue
      '255, 220, 180',     // yellow-ish
      '220, 200, 255',     // lavender
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function maybeAddShootingStar() {
    if (Math.random() < 0.003 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 6,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        opacity: 1,
        life: 1
      });
    }
  }

  function animate(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw stars
    for (const star of stars) {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset);
      const opacity = star.opacity * (0.6 + 0.4 * twinkle);
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${star.color}, ${opacity})`;
      ctx.fill();

      // Add subtle glow to brighter stars
      if (star.size > 1.5) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${opacity * 0.1})`;
        ctx.fill();
      }
    }

    // Shooting stars
    maybeAddShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.life -= 0.015;
      ss.opacity = ss.life;

      if (ss.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }

      const tailX = ss.x - Math.cos(ss.angle) * ss.length;
      const tailY = ss.y - Math.sin(ss.angle) * ss.length;

      const gradient = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${ss.opacity})`);
      gradient.addColorStop(0.3, `rgba(167, 139, 250, ${ss.opacity * 0.6})`);
      gradient.addColorStop(1, `rgba(167, 139, 250, 0)`);

      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Head glow
      ctx.beginPath();
      ctx.arc(ss.x, ss.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${ss.opacity})`;
      ctx.fill();
    }

    animationId = requestAnimationFrame(animate);
  }

  resize();
  createStars();
  animationId = requestAnimationFrame(animate);

  window.addEventListener('resize', () => {
    resize();
    createStars();
  });
}

export function destroyStarfield() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
}
