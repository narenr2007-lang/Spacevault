// ═══════════════════════════════════════════
// CosmosVault — Constellation Explorer
// ═══════════════════════════════════════════

import { featuredConstellations, allConstellations } from '../data/constellations-data.js';

export function renderConstellations(container) {
  container.innerHTML = `
    <div class="canvas-container" id="constellation-container" style="padding-top:60px;">
      <canvas id="constellation-canvas"></canvas>
      <div style="position:absolute;top:70px;left:10px;z-index:10;max-width:calc(100vw - 20px);">
        <h2 style="font-size:clamp(0.8rem,2.5vw,1.3rem);margin-bottom:0.3rem;background:var(--gradient-nebula);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Constellation Explorer</h2>
        <p style="font-size:clamp(0.6rem,1.8vw,0.75rem);color:var(--text-muted);">Click a constellation · Stars are interactive</p>
      </div>
      <div class="search-bar" style="position:absolute;top:75px;right:10px;z-index:10;max-width:min(260px, calc(100vw - 200px));">
        <span class="search-icon">&#x2315;</span>
        <input type="text" id="constellation-search" placeholder="Search..." />
      </div>
      <div id="constellation-list" style="position:absolute;top:115px;right:10px;z-index:10;max-height:50vh;overflow-y:auto;width:min(260px, calc(100vw - 20px));display:none;"></div>
      <div class="info-panel" id="constellation-info" style="position:absolute;bottom:60px;left:10px;display:none;z-index:10;max-width:min(380px, calc(100vw - 20px));width:100%;">
        <button id="close-constellation-info" style="position:absolute;top:8px;right:12px;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1.4rem;padding:4px;z-index:2;">✕</button>
        <div id="constellation-info-content"></div>
      </div>
      <div class="info-panel" id="star-detail-panel" style="position:absolute;bottom:60px;right:10px;display:none;z-index:10;max-width:min(300px, calc(100vw - 20px));width:100%;">
        <button id="close-star-detail" style="position:absolute;top:8px;right:12px;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1.4rem;padding:4px;z-index:2;">✕</button>
        <div id="star-detail-content"></div>
      </div>
      <div id="constellation-tooltip" class="tooltip" style="display:none;"></div>
      <div class="explorer-controls">
        <button id="const-back" title="Back to Sky">↩</button>
        <button id="const-zoom-in" title="Zoom In">+</button>
        <button id="const-zoom-out" title="Zoom Out">−</button>
      </div>
      <div class="warp-overlay" id="warp-overlay">
        <canvas id="warp-canvas"></canvas>
      </div>
    </div>
  `;

  const canvas = document.getElementById('constellation-canvas');
  const ctx = canvas.getContext('2d');
  const tooltip = document.getElementById('constellation-tooltip');
  const infoPanel = document.getElementById('constellation-info');
  const infoContent = document.getElementById('constellation-info-content');
  const starPanel = document.getElementById('star-detail-panel');
  const starContent = document.getElementById('star-detail-content');
  const warpOverlay = document.getElementById('warp-overlay');
  const warpCanvas = document.getElementById('warp-canvas');
  const warpCtx = warpCanvas.getContext('2d');
  const searchInput = document.getElementById('constellation-search');
  const listPanel = document.getElementById('constellation-list');

  let W, H;
  let mode = 'sky'; // 'sky' or 'focused'
  let focusedConstellation = null;
  let hoveredConstellation = null;
  let hoveredStar = null;
  let camera = { x: 0, y: 0, zoom: 1 };
  let isDragging = false;
  let lastMouse = { x: 0, y: 0 };
  let animId = null;
  let warpAnimId = null;

  // Generate background stars
  const bgStars = Array.from({ length: 500 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.5 + 0.2,
    brightness: Math.random() * 0.5 + 0.1,
    twinkleSpeed: Math.random() * 0.003 + 0.001,
  }));

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    warpCanvas.width = W;
    warpCanvas.height = H;
  }

  function draw(time) {
    ctx.clearRect(0, 0, W, H);

    // Background stars
    bgStars.forEach(s => {
      const twinkle = Math.sin(time * s.twinkleSpeed + s.x * 100) * 0.3 + 0.7;
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 210, 230, ${s.brightness * twinkle})`;
      ctx.fill();
    });

    if (mode === 'sky') {
      drawSkyView(time);
    } else if (mode === 'focused') {
      drawFocusedView(time);
    }

    animId = requestAnimationFrame(draw);
  }

  function drawSkyView(time) {
    hoveredConstellation = null;

    featuredConstellations.forEach(c => {
      const cx = c.cx * W;
      const cy = c.cy * H + 40;

      // Draw constellation lines
      c.lines.forEach(([s1, s2]) => {
        const star1 = c.stars[s1];
        const star2 = c.stars[s2];
        const x1 = cx + (star1.x - 0.5) * 150;
        const y1 = cy + (star1.y - 0.5) * 120;
        const x2 = cx + (star2.x - 0.5) * 150;
        const y2 = cy + (star2.y - 0.5) * 120;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = 'rgba(167, 139, 250, 0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Draw constellation stars
      c.stars.forEach(star => {
        const x = cx + (star.x - 0.5) * 150;
        const y = cy + (star.y - 0.5) * 120;
        const starSize = Math.max(4 - star.mag * 0.5, 1.5);

        ctx.beginPath();
        ctx.arc(x, y, starSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 240, ${0.6 + (3 - star.mag) * 0.1})`;
        ctx.fill();

        // Glow
        const glow = ctx.createRadialGradient(x, y, 0, x, y, starSize * 3);
        glow.addColorStop(0, 'rgba(255, 255, 240, 0.15)');
        glow.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(x, y, starSize * 3, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      });

      // Label
      ctx.fillStyle = 'rgba(167, 139, 250, 0.6)';
      ctx.font = '11px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText(c.name, cx, cy + 75);

      // Hit test for constellation
      const dx = lastMouse.x - cx;
      const dy = lastMouse.y - cy;
      if (Math.abs(dx) < 100 && Math.abs(dy) < 90) {
        hoveredConstellation = c;
      }
    });

    // Tooltip
    if (hoveredConstellation) {
      tooltip.style.display = 'block';
      tooltip.style.left = (lastMouse.x + canvas.getBoundingClientRect().left) + 15 + 'px';
      tooltip.style.top = (lastMouse.y + canvas.getBoundingClientRect().top) - 10 + 'px';
      tooltip.textContent = `${hoveredConstellation.name} — Click to explore`;
      canvas.style.cursor = 'pointer';
    } else {
      tooltip.style.display = 'none';
      canvas.style.cursor = 'default';
    }
  }

  function drawFocusedView(time) {
    if (!focusedConstellation) return;
    const c = focusedConstellation;
    const cx = W / 2;
    const cy = H / 2;
    const scale = Math.min(W, H) * 0.35 * camera.zoom;

    hoveredStar = null;

    // Draw constellation lines with glow
    c.lines.forEach(([s1, s2]) => {
      const star1 = c.stars[s1];
      const star2 = c.stars[s2];
      const x1 = cx + (star1.x - 0.5) * scale;
      const y1 = cy + (star1.y - 0.5) * scale;
      const x2 = cx + (star2.x - 0.5) * scale;
      const y2 = cy + (star2.y - 0.5) * scale;

      // Line glow
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.08)';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Line
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    // Draw stars
    c.stars.forEach((star, idx) => {
      const x = cx + (star.x - 0.5) * scale;
      const y = cy + (star.y - 0.5) * scale;
      const baseSize = Math.max(8 - star.mag * 1.5, 3);
      const twinkle = Math.sin(time * 0.002 + idx) * 0.15 + 0.85;

      // Outer glow
      const glow = ctx.createRadialGradient(x, y, 0, x, y, baseSize * 5);
      glow.addColorStop(0, `rgba(255, 248, 220, ${0.2 * twinkle})`);
      glow.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(x, y, baseSize * 5, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Star body
      ctx.beginPath();
      ctx.arc(x, y, baseSize, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 240, ${twinkle})`;
      ctx.fill();

      // Cross flare
      const flareLen = baseSize * 2.5;
      ctx.beginPath();
      ctx.moveTo(x - flareLen, y);
      ctx.lineTo(x + flareLen, y);
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 * twinkle})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y - flareLen);
      ctx.lineTo(x, y + flareLen);
      ctx.stroke();

      // Label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.font = '10px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText(star.name, x, y + baseSize + 16);

      // Hit test
      const dx = lastMouse.x - x;
      const dy = lastMouse.y - y;
      if (dx * dx + dy * dy < (baseSize + 15) * (baseSize + 15)) {
        hoveredStar = { ...star, screenX: x, screenY: y };
      }
    });

    // Star hover
    if (hoveredStar) {
      tooltip.style.display = 'block';
      tooltip.style.left = (lastMouse.x + canvas.getBoundingClientRect().left) + 15 + 'px';
      tooltip.style.top = (lastMouse.y + canvas.getBoundingClientRect().top) - 10 + 'px';
      tooltip.textContent = `${hoveredStar.name} — Click for details`;
      canvas.style.cursor = 'pointer';
    } else {
      tooltip.style.display = 'none';
      canvas.style.cursor = 'default';
    }
  }

  // Warp travel animation
  function playWarpAnimation(callback) {
    warpOverlay.classList.add('active');
    let progress = 0;

    function warpFrame() {
      warpCtx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      warpCtx.fillRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;
      const streakCount = 80;

      for (let i = 0; i < streakCount; i++) {
        const angle = (i / streakCount) * Math.PI * 2 + progress * 0.1;
        const r1 = progress * 200 + Math.random() * 100;
        const r2 = r1 + 30 + progress * 50;

        const x1 = cx + Math.cos(angle) * r1;
        const y1 = cy + Math.sin(angle) * r1;
        const x2 = cx + Math.cos(angle) * r2;
        const y2 = cy + Math.sin(angle) * r2;

        const grad = warpCtx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, `rgba(167, 139, 250, ${Math.min(progress * 0.5, 0.8)})`);
        grad.addColorStop(1, 'transparent');

        warpCtx.beginPath();
        warpCtx.moveTo(x1, y1);
        warpCtx.lineTo(x2, y2);
        warpCtx.strokeStyle = grad;
        warpCtx.lineWidth = 1 + Math.random() * 2;
        warpCtx.stroke();
      }

      // Central flash
      if (progress > 1.5) {
        const flash = ctx.createRadialGradient(cx, cy, 0, cx, cy, (progress - 1.5) * 500);
        flash.addColorStop(0, `rgba(255, 255, 255, ${Math.min((progress - 1.5) * 2, 1)})`);
        flash.addColorStop(1, 'transparent');
        warpCtx.beginPath();
        warpCtx.arc(cx, cy, (progress - 1.5) * 500, 0, Math.PI * 2);
        warpCtx.fillStyle = flash;
        warpCtx.fill();
      }

      progress += 0.03;

      if (progress < 2.5) {
        warpAnimId = requestAnimationFrame(warpFrame);
      } else {
        warpCtx.clearRect(0, 0, W, H);
        warpOverlay.classList.remove('active');
        callback();
      }
    }

    warpFrame();
  }

  // Event handlers
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    lastMouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  });

  canvas.addEventListener('click', (e) => {
    if (mode === 'sky' && hoveredConstellation) {
      const target = hoveredConstellation;
      playWarpAnimation(() => {
        focusedConstellation = target;
        mode = 'focused';
        showConstellationInfo(target);
      });
    } else if (mode === 'focused' && hoveredStar) {
      showStarDetail(hoveredStar);
    }
  });

  canvas.addEventListener('wheel', (e) => {
    if (mode === 'focused') {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      camera.zoom = Math.max(0.5, Math.min(5, camera.zoom * delta));
    }
  }, { passive: false });

  // Search
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (!query) {
      listPanel.style.display = 'none';
      return;
    }

    const matches = allConstellations.filter(c => c.toLowerCase().includes(query));
    listPanel.style.display = 'block';
    listPanel.innerHTML = matches.map(c => {
      const featured = featuredConstellations.find(f => f.name === c);
      return `<div class="glass-card" style="padding:0.6rem 1rem;margin-bottom:0.3rem;cursor:${featured ? 'pointer' : 'default'};font-size:0.85rem;" 
        ${featured ? `data-constellation="${c}"` : ''}>
         ${c} ${featured ? '<span style="font-size:0.7rem;color:var(--nebula-violet);">Interactive</span>' : '<span style="font-size:0.7rem;color:var(--text-muted);">Listed</span>'}
      </div>`;
    }).join('');

    listPanel.querySelectorAll('[data-constellation]').forEach(el => {
      el.addEventListener('click', () => {
        const name = el.dataset.constellation;
        const target = featuredConstellations.find(c => c.name === name);
        if (target) {
          searchInput.value = '';
          listPanel.style.display = 'none';
          playWarpAnimation(() => {
            focusedConstellation = target;
            mode = 'focused';
            showConstellationInfo(target);
          });
        }
      });
    });
  });

  function showConstellationInfo(c) {
    infoPanel.style.display = 'block';
    infoContent.innerHTML = `
      <h3 style="color:var(--star-gold);margin-bottom:0.3rem;">${c.name}</h3>
      <p style="font-size:0.75rem;color:var(--nebula-violet);font-style:italic;margin-bottom:0.8rem;">${c.latin}</p>
      <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:0.8rem;">${c.mythology}</p>
      <div class="stat"><span class="stat-label">Best Season</span><span class="stat-value">${c.bestSeason}</span></div>
      <div class="stat"><span class="stat-label">Main Stars</span><span class="stat-value">${c.stars.length}</span></div>
      <p style="font-size:0.75rem;color:var(--text-muted);margin-top:0.8rem;">Click individual stars for details</p>
    `;
  }

  function showStarDetail(star) {
    starPanel.style.display = 'block';
    starContent.innerHTML = `
      <h3 style="color:var(--star-gold);margin-bottom:0.5rem;">${star.name}</h3>
      <div class="stat"><span class="stat-label">Type</span><span class="stat-value">${star.type}</span></div>
      <div class="stat"><span class="stat-label">Magnitude</span><span class="stat-value">${star.mag}</span></div>
      <div class="stat"><span class="stat-label">Distance</span><span class="stat-value">${star.dist}</span></div>
    `;
  }

  // Controls
  document.getElementById('const-back').addEventListener('click', () => {
    mode = 'sky';
    focusedConstellation = null;
    camera.zoom = 1;
    infoPanel.style.display = 'none';
    starPanel.style.display = 'none';
  });
  document.getElementById('const-zoom-in').addEventListener('click', () => {
    camera.zoom = Math.min(5, camera.zoom * 1.3);
  });
  document.getElementById('const-zoom-out').addEventListener('click', () => {
    camera.zoom = Math.max(0.5, camera.zoom * 0.7);
  });
  document.getElementById('close-constellation-info').addEventListener('click', () => {
    infoPanel.style.display = 'none';
  });
  document.getElementById('close-star-detail').addEventListener('click', () => {
    starPanel.style.display = 'none';
  });

  resize();
  animId = requestAnimationFrame(draw);
  window.addEventListener('resize', resize);

  return () => {
    if (animId) cancelAnimationFrame(animId);
    if (warpAnimId) cancelAnimationFrame(warpAnimId);
    window.removeEventListener('resize', resize);
  };
}
