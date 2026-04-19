// ═══════════════════════════════════════════
// CosmosVault — Explore Page (Apple-style Scroll)
// ═══════════════════════════════════════════

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { spaceContent } from '../data/space-content.js';

gsap.registerPlugin(ScrollTrigger);

export function renderExplore(container) {
  // Frame-based animation configs: map section keys to their frame folders and counts
  const frameAnimations = {
    galaxyCollision: { folder: '/galaxy-frames/frame-', totalFrames: 240, frames: [], loaded: 0 },
    supernova: { folder: '/supernova-frames/frame-', totalFrames: 240, frames: [], loaded: 0 },
    blackHoles: { folder: '/blackhole-frames/frame-', totalFrames: 240, frames: [], loaded: 0 },
  };

  // Preload all frame images
  Object.keys(frameAnimations).forEach(key => {
    const config = frameAnimations[key];
    for (let i = 1; i <= config.totalFrames; i++) {
      const img = new Image();
      const num = String(i).padStart(3, '0');
      img.src = `${config.folder}${num}.jpg`;
      img.onload = () => { config.loaded++; };
      config.frames.push(img);
    }
  });

  const sections = [
    { key: 'binaryStars', side: 'left', color: '#fbbf24' },
    { key: 'galaxyCollision', side: 'right', color: '#a78bfa' },
    { key: 'supernova', side: 'left', color: '#ef4444' },
    { key: 'blackHoles', side: 'right', color: '#8b5cf6' },
    { key: 'cometOrbits', side: 'left', color: '#06b6d4' },
    { key: 'nebulae', side: 'right', color: '#f472b6' },
    { key: 'pulsars', side: 'left', color: '#14b8a6' },
    { key: 'darkMatter', side: 'right', color: '#3b82f6' },
    { key: 'exoplanets', side: 'left', color: '#fbbf24' },
    { key: 'asteroids', side: 'right', color: '#f59e0b' },
  ];

  container.innerHTML = `
    <section class="hero" style="min-height:70vh;">
      <span class="badge">Interactive Journey</span>
      <h1>Explore <span class="gradient-text">Space</span></h1>
      <p class="hero-subtitle">Scroll through the cosmos — each section comes alive with animations as you journey deeper into the universe.</p>
      <div class="scroll-indicator">
        <span>Begin scrolling</span>
        <div class="arrow"></div>
      </div>
    </section>
    ${sections.map((s, i) => {
      const data = spaceContent[s.key];
      return `
        <div class="scroll-section-wrapper" id="section-${i}" style="height:250vh;position:relative;">
          <div class="scroll-section" style="position:sticky;top:0;height:100vh;">
            <div class="visual">
              <canvas id="canvas-${i}" style="width:100%;height:100%;"></canvas>
            </div>
            <div class="content ${s.side}" style="opacity:0;" id="content-${i}">
              <h2 style="font-size:clamp(0.85rem,2.2vw,1.6rem);">${data.title.split(' ').map((w, wi) => wi === 0 ? `<span class="highlight">${w}</span>` : w).join(' ')}</h2>
              <p style="color:var(--star-gold);font-size:0.9rem;font-style:italic;margin-bottom:0.8rem;">${data.subtitle}</p>
              <p>${data.description}</p>
              <div class="fact-box">
                <div class="fact-label">Did You Know?</div>
                <p>${data.funFact}</p>
              </div>
              <div style="margin-top:1rem;">
                ${data.facts.slice(0, 3).map(f => `<p style="font-size:0.8rem;color:var(--text-muted);padding:0.3rem 0;border-bottom:1px solid rgba(255,255,255,0.03);">• ${f}</p>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('')}
    <section class="section" style="min-height:50vh;">
      <div class="section-header">
        <h2>Continue Exploring</h2>
        <p>There's so much more to discover in the universe.</p>
      </div>
      <div class="hero-buttons">
        <a href="#/milkyway" class="btn btn-primary">Milky Way Explorer</a>
        <a href="#/constellations" class="btn btn-secondary">Constellation Explorer</a>
      </div>
    </section>
  `;

  // Initialize canvases and animations
  const canvasAnimations = [];
  sections.forEach((s, i) => {
    const canvas = document.getElementById(`canvas-${i}`);
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const animFn = getAnimationFunction(s.key, ctx, canvas, s.color, frameAnimations);
    canvasAnimations.push({ ctx, canvas, animFn, progress: 0 });

    // GSAP ScrollTrigger for content fade-in
    gsap.to(`#content-${i}`, {
      opacity: 1,
      x: 0,
      duration: 0.5,
      scrollTrigger: {
        trigger: `#section-${i}`,
        start: 'top 30%',
        end: 'top -20%',
        toggleActions: 'play none none reverse',
      }
    });

    gsap.from(`#content-${i}`, {
      x: s.side === 'left' ? -80 : 80,
      scrollTrigger: {
        trigger: `#section-${i}`,
        start: 'top 30%',
        end: 'top -20%',
        toggleActions: 'play none none reverse',
      }
    });

    // Scroll-linked canvas animation
    ScrollTrigger.create({
      trigger: `#section-${i}`,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        canvasAnimations[i].progress = self.progress;
      }
    });
  });

  // Animation loop
  let running = true;
  let time = 0;
  function animate() {
    if (!running) return;
    time += 0.016;
    canvasAnimations.forEach(ca => {
      ca.animFn(ca.progress, time);
    });
    requestAnimationFrame(animate);
  }
  animate();

  // Handle resize
  function handleResize() {
    canvasAnimations.forEach(ca => {
      ca.canvas.width = window.innerWidth;
      ca.canvas.height = window.innerHeight;
    });
  }
  window.addEventListener('resize', handleResize);

  return () => {
    running = false;
    window.removeEventListener('resize', handleResize);
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}

function getAnimationFunction(key, ctx, canvas, color, frameAnimations) {
  // Use frame-based animation for galaxy, supernova, and blackhole
  if (key === 'galaxyCollision' || key === 'supernova' || key === 'blackHoles') {
    return frameSequenceAnim(ctx, canvas, frameAnimations[key]);
  }
  switch (key) {
    case 'binaryStars': return binaryStarsAnim(ctx, canvas);
    case 'cometOrbits': return cometAnim(ctx, canvas);
    case 'nebulae': return nebulaeAnim(ctx, canvas);
    case 'pulsars': return pulsarAnim(ctx, canvas);
    case 'darkMatter': return darkMatterAnim(ctx, canvas);
    case 'exoplanets': return exoplanetAnim(ctx, canvas);
    case 'asteroids': return asteroidAnim(ctx, canvas);
    default: return () => {};
  }
}

// ── Frame Sequence Animation (scroll-driven image sequence) ──
function frameSequenceAnim(ctx, canvas, config) {
  let lastFrameIndex = -1;
  return (progress, time) => {
    const totalFrames = config.totalFrames;
    const frameIndex = Math.min(Math.floor(progress * totalFrames), totalFrames - 1);
    if (frameIndex === lastFrameIndex) return; // no change, skip redraw
    const img = config.frames[frameIndex];
    if (!img || !img.complete || !img.naturalWidth) return;
    lastFrameIndex = frameIndex;

    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Cover-fit the image to the canvas
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = W / H;
    let drawW, drawH, drawX, drawY;
    if (canvasAspect > imgAspect) {
      drawW = W;
      drawH = W / imgAspect;
      drawX = 0;
      drawY = (H - drawH) / 2;
    } else {
      drawH = H;
      drawW = H * imgAspect;
      drawX = (W - drawW) / 2;
      drawY = 0;
    }
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  };
}

// ── Binary Star System ──
function binaryStarsAnim(ctx, canvas) {
  return (progress, time) => {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.6, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    const orbitRadius = 80 - progress * 30;
    const speed = 1 + progress * 3;
    const angle = time * speed;

    // Star 1
    const x1 = cx + Math.cos(angle) * orbitRadius;
    const y1 = cy + Math.sin(angle) * orbitRadius * 0.6;

    // Star 2
    const x2 = cx + Math.cos(angle + Math.PI) * orbitRadius;
    const y2 = cy + Math.sin(angle + Math.PI) * orbitRadius * 0.6;

    // Connecting energy field
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.1 + progress * 0.2})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Orbit trail
    ctx.beginPath();
    ctx.ellipse(cx, cy, orbitRadius, orbitRadius * 0.6, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Star glow + body
    drawStar(ctx, x1, y1, 20 + progress * 5, '#fff8e0', '#ffd700');
    drawStar(ctx, x2, y2, 15 + progress * 3, '#ffe0b0', '#ff8c00');

    // Particles between stars during merge
    if (progress > 0.5) {
      const count = Math.floor((progress - 0.5) * 40);
      for (let i = 0; i < count; i++) {
        const t = Math.random();
        const px = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 20;
        const py = y1 + (y2 - y1) * t + (Math.random() - 0.5) * 20;
        ctx.beginPath();
        ctx.arc(px, py, Math.random() * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251, 191, 36, ${Math.random() * 0.6})`;
        ctx.fill();
      }
    }
  };
}

// ── Galaxy Collision ── (now using frame-based animation, see frameSequenceAnim)

// ── Supernova ── (now using frame-based animation, see frameSequenceAnim)

// ── Black Hole ── (now using frame-based animation, see frameSequenceAnim)

// ── Comet ──
function cometAnim(ctx, canvas) {
  return (progress, time) => {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.55, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    // Sun
    drawStar(ctx, cx, cy, 25, '#fff8e0', '#ffd700');

    // Comet position along elliptical orbit
    const angle = progress * Math.PI * 2 + time * 0.3;
    const a = 200, b = 120;
    const cometX = cx + Math.cos(angle) * a;
    const cometY = cy + Math.sin(angle) * b;

    // Orbit path
    ctx.beginPath();
    ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Tail (points away from sun)
    const dx = cometX - cx;
    const dy = cometY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const tailDir = { x: dx / dist, y: dy / dist };
    const tailLength = 60 + (1 - dist / (a + 50)) * 100;

    const tailGrad = ctx.createLinearGradient(
      cometX, cometY,
      cometX + tailDir.x * tailLength, cometY + tailDir.y * tailLength
    );
    tailGrad.addColorStop(0, 'rgba(6, 182, 212, 0.6)');
    tailGrad.addColorStop(0.5, 'rgba(6, 182, 212, 0.2)');
    tailGrad.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.moveTo(cometX, cometY);
    ctx.lineTo(cometX + tailDir.x * tailLength + tailDir.y * 15, cometY + tailDir.y * tailLength - tailDir.x * 15);
    ctx.lineTo(cometX + tailDir.x * tailLength - tailDir.y * 15, cometY + tailDir.y * tailLength + tailDir.x * 15);
    ctx.closePath();
    ctx.fillStyle = tailGrad;
    ctx.fill();

    // Dust tail
    for (let i = 0; i < 30; i++) {
      const t = Math.random();
      const spread = (Math.random() - 0.5) * 30 * t;
      const px = cometX + tailDir.x * tailLength * t + tailDir.y * spread;
      const py = cometY + tailDir.y * tailLength * t - tailDir.x * spread;
      ctx.beginPath();
      ctx.arc(px, py, Math.random() * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(6, 182, 212, ${(1 - t) * 0.4})`;
      ctx.fill();
    }

    // Comet nucleus
    drawStar(ctx, cometX, cometY, 6, '#e0f7fa', '#06b6d4');
  };
}

// ── Nebulae ──
function nebulaeAnim(ctx, canvas) {
  const cloudSeeds = Array.from({ length: 12 }, () => ({
    ox: (Math.random() - 0.5) * 200,
    oy: (Math.random() - 0.5) * 150,
    size: 40 + Math.random() * 80,
    hue: 280 + Math.random() * 60,
    speed: (Math.random() - 0.5) * 0.3,
  }));

  return (progress, time) => {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.45, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    // Nebula clouds
    cloudSeeds.forEach(c => {
      const x = cx + c.ox + Math.sin(time * c.speed) * 20;
      const y = cy + c.oy + Math.cos(time * c.speed * 0.7) * 15;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, c.size * (0.5 + progress * 0.5));
      grad.addColorStop(0, `hsla(${c.hue}, 70%, 50%, ${0.1 + progress * 0.15})`);
      grad.addColorStop(0.5, `hsla(${c.hue + 20}, 60%, 40%, ${0.05 + progress * 0.08})`);
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(x, y, c.size * (0.5 + progress * 0.5), 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });

    // Emerging stars
    if (progress > 0.4) {
      const starCount = Math.floor((progress - 0.4) * 25);
      for (let i = 0; i < starCount; i++) {
        const a = (i / starCount) * Math.PI * 2;
        const r = 30 + i * 8;
        const sx = cx + Math.cos(a + time * 0.1) * r;
        const sy = cy + Math.sin(a + time * 0.1) * r * 0.7;
        const glow = Math.sin(time * 3 + i) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(sx, sy, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${glow})`;
        ctx.fill();
      }
    }
  };
}

// ── Pulsar ──
function pulsarAnim(ctx, canvas) {
  return (progress, time) => {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.55, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    const spinSpeed = 2 + progress * 8;
    const angle = time * spinSpeed;

    // Rotation beams
    for (let b = 0; b < 2; b++) {
      const beamAngle = angle + b * Math.PI;
      const beamLength = 200 + progress * 100;
      const bx = cx + Math.cos(beamAngle) * beamLength;
      const by = cy + Math.sin(beamAngle) * beamLength;

      const grad = ctx.createLinearGradient(cx, cy, bx, by);
      grad.addColorStop(0, 'rgba(20, 184, 166, 0.8)');
      grad.addColorStop(0.3, 'rgba(20, 184, 166, 0.3)');
      grad.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      const perpX = -Math.sin(beamAngle) * 8;
      const perpY = Math.cos(beamAngle) * 8;
      ctx.lineTo(bx + perpX * 3, by + perpY * 3);
      ctx.lineTo(bx - perpX * 3, by - perpY * 3);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }

    // Magnetic field lines
    for (let i = 0; i < 4; i++) {
      const fieldAngle = (i / 4) * Math.PI * 2 + angle * 0.1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 60 + i * 15, 60 + i * 15, fieldAngle, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(20, 184, 166, ${0.05 - i * 0.01})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Neutron star core
    drawStar(ctx, cx, cy, 10 + Math.sin(time * 20) * 2, '#e0fff8', '#14b8a6');
  };
}

// ── Dark Matter ──
function darkMatterAnim(ctx, canvas) {
  const particles = Array.from({ length: 150 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 3 + 1,
    speed: Math.random() * 0.001 + 0.0003,
  }));

  return (progress, time) => {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Dark matter web
    particles.forEach((p, i) => {
      p.x += Math.sin(time + i) * p.speed;
      p.y += Math.cos(time + i * 0.7) * p.speed;

      const px = ((p.x % 1) + 1) % 1 * W;
      const py = ((p.y % 1) + 1) % 1 * H;

      // Visible matter (galaxies)
      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 130, 246, ${0.3 + Math.sin(time + i) * 0.2})`;
      ctx.fill();

      // Dark matter halo (invisible but shown in purple)
      if (progress > 0.2) {
        const haloOpacity = (progress - 0.2) * 0.3;
        ctx.beginPath();
        ctx.arc(px, py, p.size * 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${haloOpacity * 0.1})`;
        ctx.fill();
      }

      // Web connections
      particles.forEach((p2, j) => {
        if (j <= i) return;
        const px2 = ((p2.x % 1) + 1) % 1 * W;
        const py2 = ((p2.y % 1) + 1) % 1 * H;
        const dist = Math.sqrt((px - px2) ** 2 + (py - py2) ** 2);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px2, py2);
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 100) * 0.1 * (0.5 + progress)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });

    // Universe expansion indicator
    if (progress > 0.5) {
      const expandProgress = (progress - 0.5) * 2;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 50 + expandProgress * 200, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * expandProgress})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 10]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  };
}

// ── Exoplanet Transit ──
function exoplanetAnim(ctx, canvas) {
  return (progress, time) => {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.55, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    // Host star
    const starRadius = 50;
    drawStar(ctx, cx, cy, starRadius, '#fff8e0', '#ffd700');

    // Planet transit
    const planetAngle = progress * Math.PI * 2 + time * 0.2;
    const planetDist = 120;
    const planetX = cx + Math.cos(planetAngle) * planetDist;
    const planetY = cy + Math.sin(planetAngle) * planetDist * 0.15;
    const planetR = 12;

    // Planet shadow on star (transit)
    if (Math.abs(planetX - cx) < starRadius + planetR && Math.abs(planetY - cy) < starRadius) {
      // Light curve dip indicator
      const dipAmount = 1 - (planetR * 2) / (starRadius * 2);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.5)';
      ctx.font = '14px Inter';
      ctx.fillText(`Brightness: ${(dipAmount * 100).toFixed(1)}%`, cx - 50, cy + starRadius + 40);
    }

    // Orbit path
    ctx.beginPath();
    ctx.ellipse(cx, cy, planetDist, planetDist * 0.15, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Planet
    ctx.beginPath();
    ctx.arc(planetX, planetY, planetR, 0, Math.PI * 2);
    ctx.fillStyle = '#3b82f6';
    ctx.fill();

    // Planet atmosphere
    ctx.beginPath();
    ctx.arc(planetX, planetY, planetR + 2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Light curve graph at bottom
    const graphY = H * 0.8;
    const graphW = 300;
    const graphH = 60;
    const graphX = cx - graphW / 2;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.strokeRect(graphX, graphY - graphH / 2, graphW, graphH);

    ctx.beginPath();
    for (let i = 0; i <= graphW; i++) {
      const t = i / graphW;
      const transitPhase = Math.abs(t - 0.5) * 4;
      const dip = transitPhase < 1 ? (1 - transitPhase) * 15 : 0;
      ctx.lineTo(graphX + i, graphY - dip + Math.sin(t * 20 + time) * 1);
    }
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.font = '11px Orbitron';
    ctx.fillText('LIGHT CURVE', graphX, graphY + graphH / 2 + 15);
  };
}

// ── Asteroids ──
function asteroidAnim(ctx, canvas) {
  const asteroids = Array.from({ length: 80 }, () => ({
    angle: Math.random() * Math.PI * 2,
    radius: 120 + Math.random() * 80,
    size: 1 + Math.random() * 4,
    speed: 0.001 + Math.random() * 0.003,
    wobble: Math.random() * 10,
  }));

  const meteors = [];

  return (progress, time) => {
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.5, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    // Sun
    drawStar(ctx, cx, cy, 20, '#fff8e0', '#ffd700');

    // Asteroid belt
    asteroids.forEach(a => {
      a.angle += a.speed;
      const r = a.radius + Math.sin(time + a.wobble) * 5;
      const ax = cx + Math.cos(a.angle) * r;
      const ay = cy + Math.sin(a.angle) * r * 0.35;

      ctx.beginPath();
      ctx.arc(ax, ay, a.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180, 160, 140, ${0.4 + Math.random() * 0.3})`;
      ctx.fill();
    });

    // Belt outline
    ctx.beginPath();
    ctx.ellipse(cx, cy, 120, 42, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.05)';
    ctx.lineWidth = 80;
    ctx.stroke();

    // Meteor shower (progress dependent)
    if (progress > 0.5) {
      if (Math.random() < 0.1) {
        meteors.push({
          x: Math.random() * W,
          y: 0,
          vx: (Math.random() - 0.5) * 3 - 2,
          vy: 5 + Math.random() * 5,
          life: 1,
          length: 30 + Math.random() * 50,
        });
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.02;

        if (m.life <= 0 || m.y > H) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - m.vx * m.length / m.vy;
        const tailY = m.y - m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(245, 158, 11, ${m.life})`);
        grad.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
  };
}

// ── Helper: Draw a glowing star ──
function drawStar(ctx, x, y, radius, innerColor, outerColor) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 3);
  glow.addColorStop(0, outerColor + '30');
  glow.addColorStop(1, 'transparent');
  ctx.beginPath();
  ctx.arc(x, y, radius * 3, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();

  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(1, outerColor);
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
}

function drawGlow(ctx, x, y, radius, color) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, color + '40');
  grad.addColorStop(1, 'transparent');
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
}

function createGalaxyStars(count) {
  return Array.from({ length: count }, () => {
    const armAngle = Math.floor(Math.random() * 3) * (Math.PI * 2 / 3);
    const dist = Math.random() * 100;
    const spiralAngle = armAngle + dist * 0.03;
    return {
      angle: spiralAngle + (Math.random() - 0.5) * 0.5,
      dist: dist,
      size: Math.random() * 1.5 + 0.3,
      brightness: Math.random(),
    };
  });
}

function drawGalaxy(ctx, stars, cx, cy, time, color1, color2, scale) {
  stars.forEach(s => {
    const angle = s.angle + time * 0.1;
    const dist = s.dist * scale;
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist * 0.4;
    ctx.beginPath();
    ctx.arc(x, y, s.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${s.brightness > 0.7 ? '255,255,255' : '167,139,250'}, ${s.brightness * 0.6})`;
    ctx.fill();
  });
}
