// ═══════════════════════════════════════════
// CosmosVault — Milky Way Galaxy Explorer
// ═══════════════════════════════════════════

import { notableStars, milkyWayRegions } from '../data/milkyway-data.js';

export function renderMilkyWay(container) {
  container.innerHTML = `
    <div class="canvas-container" id="milkyway-container" style="padding-top:60px;">
      <canvas id="milkyway-canvas"></canvas>
      <div class="info-panel" id="star-info" style="position:absolute;top:70px;right:10px;display:none;z-index:10;max-height:calc(100vh - 90px);overflow-y:auto;max-width:min(380px, calc(100vw - 20px));width:100%;">
        <button id="close-info" style="position:absolute;top:8px;right:12px;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1.4rem;padding:4px;z-index:2;">✕</button>
        <div id="star-info-content"></div>
      </div>
      <div class="explorer-controls" id="mw-controls">
        <button id="mw-zoom-in" title="Zoom In">+</button>
        <button id="mw-zoom-out" title="Zoom Out">−</button>
        <button id="mw-reset" title="Reset View">⟲</button>
      </div>
      <div style="position:absolute;top:70px;left:10px;z-index:10;max-width:calc(100vw - 20px);">
        <h2 style="font-size:clamp(0.8rem,2.5vw,1.3rem);margin-bottom:0.3rem;background:var(--gradient-nebula);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Milky Way Explorer</h2>
        <p style="font-size:clamp(0.6rem,1.8vw,0.75rem);color:var(--text-muted);">Click any star · Scroll to zoom · Drag to pan</p>
      </div>
      <div id="mw-tooltip" class="tooltip" style="display:none;"></div>
    </div>
  `;

  const canvas = document.getElementById('milkyway-canvas');
  const ctx = canvas.getContext('2d');
  const tooltip = document.getElementById('mw-tooltip');
  const infoPanel = document.getElementById('star-info');
  const infoContent = document.getElementById('star-info-content');

  let W, H;
  let camera = { x: 0, y: 0, zoom: 1, targetZoom: 1, targetX: 0, targetY: 0 };
  let isDragging = false;
  let lastMouse = { x: 0, y: 0 };
  let animId = null;
  let hoveredStar = null;
  let selectedStar = null;
  let travelAnimation = null;

  // Background stars (static)
  const bgStars = Array.from({ length: 600 }, () => ({
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
    size: Math.random() * 1.2 + 0.2,
    brightness: Math.random() * 0.3 + 0.1,
  }));

  // Spiral arm particles
  const spiralStars = [];
  for (let arm = 0; arm < 4; arm++) {
    const armOffset = (arm / 4) * Math.PI * 2;
    for (let i = 0; i < 400; i++) {
      const dist = Math.random() * 0.4 + 0.05;
      const angle = armOffset + dist * 6 + (Math.random() - 0.5) * 0.4;
      spiralStars.push({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        size: Math.random() * 1.5 + 0.3,
        brightness: Math.random() * 0.5 + 0.2,
        hue: 220 + Math.random() * 40 + arm * 20,
      });
    }
  }

  // Core bulge
  const coreStars = Array.from({ length: 300 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 0.08;
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      size: Math.random() * 1.5 + 0.5,
      brightness: Math.random() * 0.6 + 0.4,
    };
  });

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
  }

  function worldToScreen(wx, wy) {
    const scale = Math.min(W, H) * camera.zoom;
    return {
      x: W / 2 + (wx - camera.x) * scale,
      y: H / 2 + (wy - camera.y) * scale
    };
  }

  function screenToWorld(sx, sy) {
    const scale = Math.min(W, H) * camera.zoom;
    return {
      x: (sx - W / 2) / scale + camera.x,
      y: (sy - H / 2) / scale + camera.y
    };
  }

  function draw(time) {
    ctx.clearRect(0, 0, W, H);

    // Smooth camera
    if (travelAnimation) {
      const t = travelAnimation.progress;
      camera.x += (travelAnimation.targetX - camera.x) * 0.05;
      camera.y += (travelAnimation.targetY - camera.y) * 0.05;
      camera.zoom += (travelAnimation.targetZoom - camera.zoom) * 0.05;
      travelAnimation.progress += 0.016;

      // Draw warp streaks during travel
      if (t < 0.5) {
        const streakIntensity = Math.sin(t * Math.PI);
        for (let i = 0; i < 30 * streakIntensity; i++) {
          const sx = Math.random() * W;
          const sy = Math.random() * H;
          const len = 20 + Math.random() * 60;
          const angle = Math.atan2(sy - H / 2, sx - W / 2);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + Math.cos(angle) * len, sy + Math.sin(angle) * len);
          ctx.strokeStyle = `rgba(167, 139, 250, ${streakIntensity * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (travelAnimation.progress > 2) {
        travelAnimation = null;
      }
    } else {
      camera.x += (camera.targetX - camera.x) * 0.1;
      camera.y += (camera.targetY - camera.y) * 0.1;
      camera.zoom += (camera.targetZoom - camera.zoom) * 0.1;
    }

    const scale = Math.min(W, H) * camera.zoom;

    // Background stars (parallax)
    bgStars.forEach(s => {
      const { x, y } = worldToScreen(s.x * 1.5, s.y * 1.5);
      if (x < -10 || x > W + 10 || y < -10 || y > H + 10) return;
      ctx.beginPath();
      ctx.arc(x, y, s.size * 0.8, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 210, 230, ${s.brightness})`;
      ctx.fill();
    });

    // Galactic core glow
    const coreScreen = worldToScreen(0, 0);
    const coreRadius = 0.12 * scale;
    const coreGlow = ctx.createRadialGradient(coreScreen.x, coreScreen.y, 0, coreScreen.x, coreScreen.y, coreRadius);
    coreGlow.addColorStop(0, 'rgba(255, 230, 150, 0.25)');
    coreGlow.addColorStop(0.3, 'rgba(255, 200, 100, 0.1)');
    coreGlow.addColorStop(0.6, 'rgba(167, 139, 250, 0.05)');
    coreGlow.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(coreScreen.x, coreScreen.y, coreRadius, 0, Math.PI * 2);
    ctx.fillStyle = coreGlow;
    ctx.fill();

    // Spiral arm stars
    spiralStars.forEach(s => {
      const { x, y } = worldToScreen(s.x, s.y);
      if (x < -10 || x > W + 10 || y < -10 || y > H + 10) return;
      const twinkle = Math.sin(time * 0.001 + s.x * 100) * 0.15 + 0.85;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(s.size * (camera.zoom * 0.5 + 0.5), 0.5), 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${s.hue}, 60%, 70%, ${s.brightness * twinkle})`;
      ctx.fill();
    });

    // Core stars
    coreStars.forEach(s => {
      const { x, y } = worldToScreen(s.x, s.y);
      if (x < -10 || x > W + 10 || y < -10 || y > H + 10) return;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(s.size * (camera.zoom * 0.3 + 0.7), 0.5), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 240, 200, ${s.brightness})`;
      ctx.fill();
    });

    // Notable stars
    hoveredStar = null;
    notableStars.forEach(star => {
      const wx = (star.x - 0.5) * 0.9;
      const wy = (star.y - 0.5) * 0.9;
      const { x, y } = worldToScreen(wx, wy);

      if (x < -50 || x > W + 50 || y < -50 || y > H + 50) return;

      const displaySize = Math.max(star.size * (0.5 + camera.zoom * 0.3), 3);

      // Glow
      const glow = ctx.createRadialGradient(x, y, 0, x, y, displaySize * 4);
      glow.addColorStop(0, star.color + '40');
      glow.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(x, y, displaySize * 4, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Star body
      ctx.beginPath();
      ctx.arc(x, y, displaySize, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      ctx.fill();

      // Selection ring
      if (selectedStar === star) {
        ctx.beginPath();
        ctx.arc(x, y, displaySize + 5, 0, Math.PI * 2);
        ctx.strokeStyle = '#a78bfa';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Label (visible when zoomed in enough)
      if (camera.zoom > 0.8) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = `${Math.min(11, 8 + camera.zoom * 2)}px Orbitron`;
        ctx.textAlign = 'center';
        ctx.fillText(star.name, x, y + displaySize + 14);
      }

      // Check hover
      const mouseWorld = screenToWorld(lastMouse.x, lastMouse.y);
      const dx = mouseWorld.x - wx;
      const dy = mouseWorld.y - wy;
      const hitRadius = 0.02 / camera.zoom;
      if (dx * dx + dy * dy < hitRadius * hitRadius) {
        hoveredStar = star;
      }
    });

    // Region labels
    if (camera.zoom < 2) {
      milkyWayRegions.forEach(r => {
        if (r.radius === 0) return;
        const angle = (r.angle * Math.PI) / 180;
        const wx = Math.cos(angle) * r.radius * 0.45;
        const wy = Math.sin(angle) * r.radius * 0.45;
        const { x, y } = worldToScreen(wx, wy);
        if (x < 0 || x > W || y < 0 || y > H) return;

        ctx.fillStyle = 'rgba(167, 139, 250, 0.25)';
        ctx.font = '10px Orbitron';
        ctx.textAlign = 'center';
        ctx.fillText(r.name, x, y);
      });
    }

    animId = requestAnimationFrame(draw);
  }

  // Event handlers
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastMouse = { x: e.clientX, y: e.clientY };
  });

  canvas.addEventListener('mousemove', (e) => {
    lastMouse = { x: e.clientX, y: e.clientY };

    if (isDragging) {
      const dx = (e.clientX - lastMouse.x) / (Math.min(W, H) * camera.zoom);
      const dy = (e.clientY - lastMouse.y) / (Math.min(W, H) * camera.zoom);
      camera.targetX -= dx;
      camera.targetY -= dy;
    }

    // Tooltip
    if (hoveredStar && !isDragging) {
      tooltip.style.display = 'block';
      tooltip.style.left = e.clientX + 15 + 'px';
      tooltip.style.top = e.clientY - 10 + 'px';
      tooltip.textContent = `${hoveredStar.name} — Click to explore`;
      canvas.style.cursor = 'pointer';
    } else {
      tooltip.style.display = 'none';
      canvas.style.cursor = isDragging ? 'grabbing' : 'grab';
    }
  });

  canvas.addEventListener('mouseup', () => { isDragging = false; });
  canvas.addEventListener('mouseleave', () => {
    isDragging = false;
    tooltip.style.display = 'none';
  });

  canvas.addEventListener('click', (e) => {
    if (hoveredStar) {
      selectStar(hoveredStar);
    }
  });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomDelta = e.deltaY > 0 ? 0.85 : 1.18;
    camera.targetZoom = Math.max(0.5, Math.min(15, camera.targetZoom * zoomDelta));
  }, { passive: false });

  // Touch support
  let lastTouchDist = 0;
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      lastMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
      lastTouchDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  });

  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (e.touches.length === 1 && isDragging) {
      const dx = (e.touches[0].clientX - lastMouse.x) / (Math.min(W, H) * camera.zoom);
      const dy = (e.touches[0].clientY - lastMouse.y) / (Math.min(W, H) * camera.zoom);
      camera.targetX -= dx;
      camera.targetY -= dy;
      lastMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scale = dist / lastTouchDist;
      camera.targetZoom = Math.max(0.5, Math.min(15, camera.targetZoom * scale));
      lastTouchDist = dist;
    }
  }, { passive: false });

  canvas.addEventListener('touchend', () => { isDragging = false; });

  function selectStar(star) {
    selectedStar = star;
    const wx = (star.x - 0.5) * 0.9;
    const wy = (star.y - 0.5) * 0.9;

    // Initiate travel animation
    travelAnimation = {
      targetX: wx,
      targetY: wy,
      targetZoom: 6,
      progress: 0
    };

    // Show info panel
    infoPanel.style.display = 'block';
    infoContent.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.8rem;margin-bottom:1rem;">
        <div style="width:20px;height:20px;border-radius:50%;background:${star.color};box-shadow:0 0 15px ${star.color};"></div>
        <h3 style="color:${star.color};margin:0;">${star.name}</h3>
      </div>
      <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1rem;">${star.description}</p>
      <div class="stat"><span class="stat-label">Type</span><span class="stat-value">${star.type}</span></div>
      <div class="stat"><span class="stat-label">Distance</span><span class="stat-value">${star.distance}</span></div>
      <div class="stat"><span class="stat-label">Magnitude</span><span class="stat-value">${star.magnitude}</span></div>
      <div class="stat"><span class="stat-label">Temperature</span><span class="stat-value">${star.temperature}</span></div>
      <div class="stat"><span class="stat-label">Luminosity</span><span class="stat-value">${star.luminosity}</span></div>
    `;
  }

  // Controls
  document.getElementById('mw-zoom-in').addEventListener('click', () => {
    camera.targetZoom = Math.min(15, camera.targetZoom * 1.5);
  });
  document.getElementById('mw-zoom-out').addEventListener('click', () => {
    camera.targetZoom = Math.max(0.5, camera.targetZoom * 0.7);
  });
  document.getElementById('mw-reset').addEventListener('click', () => {
    camera.targetX = 0;
    camera.targetY = 0;
    camera.targetZoom = 1;
    selectedStar = null;
    infoPanel.style.display = 'none';
    travelAnimation = null;
  });
  document.getElementById('close-info').addEventListener('click', () => {
    infoPanel.style.display = 'none';
    selectedStar = null;
  });

  resize();
  animId = requestAnimationFrame(draw);
  window.addEventListener('resize', resize);

  return () => {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener('resize', resize);
  };
}
