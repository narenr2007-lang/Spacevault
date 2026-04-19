// ═══════════════════════════════════════════
// CosmosVault — Rockets & Space Station Page
// ═══════════════════════════════════════════

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { rockets, spaceStationFacts, spaceTimeline } from '../data/rockets-data.js';

gsap.registerPlugin(ScrollTrigger);

export function renderRockets(container) {
  container.innerHTML = `
    <section class="hero" style="min-height:80vh;">
      <div class="glow-orb purple" style="top:20%;right:15%"></div>
      <div class="glow-orb blue" style="bottom:20%;left:10%"></div>
      <span class="badge">Space Engineering</span>
      <h1>Rockets & <span class="gradient-text">Space Stations</span></h1>
      <p class="hero-subtitle">From the first satellites to reusable rockets — explore the incredible machines that take humanity to the stars.</p>
      <div class="scroll-indicator">
        <span>Scroll to launch</span>
        <div class="arrow"></div>
      </div>
    </section>

    <!-- Rocket Launch Scroll Animation -->
    <section id="launch-section" style="height:300vh;position:relative;">
      <div style="position:sticky;top:0;height:100vh;overflow:hidden;">
        <canvas id="launch-canvas" style="width:100%;height:100%;"></canvas>
        <div id="launch-text" style="position:absolute;left:3%;top:50%;transform:translateY(-50%);max-width:min(400px, calc(100vw - 2rem));opacity:0;padding:1rem;background:rgba(5,5,16,0.5);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:12px;">
          <h2 style="font-size:clamp(0.75rem,2.5vw,1.8rem);margin-bottom:0.75rem;">The <span style="background:var(--gradient-fire);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Journey</span> Begins</h2>
          <p style="font-size:clamp(0.8rem,2vw,1.1rem);">Every rocket launch is a triumph of human engineering — millions of parts working in perfect harmony to escape Earth's gravity at over 28,000 km/h.</p>
          <div class="fact-box" style="margin-top:0.75rem;">
            <div class="fact-label">Launch Stats</div>
            <p>A rocket must reach 11.2 km/s to escape Earth's gravity entirely.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Rocket Comparison -->
    <section class="section" id="rocket-compare-section">
      <div class="section-header">
        <span class="badge">Compare</span>
        <h2>Legendary Rockets</h2>
        <p>See how the greatest rockets in history compare in size and capability.</p>
      </div>
      <div class="rocket-comparison" id="rocket-comparison"></div>
    </section>

    <!-- Rocket Details -->
    <section class="section" id="rocket-details-section">
      <div class="section-header">
        <span class="badge">Fleet</span>
        <h2>Rocket Gallery</h2>
        <p>Explore the engineering details behind each iconic launch vehicle.</p>
      </div>
      <div class="grid grid-2" id="rocket-cards"></div>
    </section>

    <!-- Space Station Section -->
    <section class="section" id="iss-section">
      <div class="section-header">
        <span class="badge">Living in Space</span>
        <h2>International Space Station</h2>
        <p>${spaceStationFacts.description}</p>
      </div>
      <div class="grid grid-3" id="iss-stats"></div>
      <div style="max-width:800px;margin-top:3rem;">
        <h3 style="font-size:0.85rem;margin-bottom:1.5rem;text-align:center;">Amazing ISS Facts</h3>
        <div id="iss-facts" class="grid grid-2"></div>
      </div>
    </section>

    <!-- Space Exploration Timeline -->
    <section class="section" id="timeline-section">
      <div class="section-header">
        <span class="badge">History</span>
        <h2>Space Exploration Timeline</h2>
        <p>Key milestones in humanity's journey to the stars.</p>
      </div>
      <div class="timeline" id="timeline"></div>
    </section>

    <!-- CTA -->
    <section class="section" style="min-height:40vh;">
      <div class="section-header">
        <h2>Keep Exploring</h2>
        <p>The universe awaits.</p>
      </div>
      <div class="hero-buttons">
        <a href="#/explore" class="btn btn-primary">Explore Space</a>
        <a href="#/milkyway" class="btn btn-secondary">Milky Way</a>
      </div>
    </section>
  `;

  // ── Rocket comparison visualization ──
  const compContainer = document.getElementById('rocket-comparison');
  const maxHeight = Math.max(...rockets.map(r => r.height));
  rockets.forEach(r => {
    const heightPercent = (r.height / maxHeight) * 250;
    compContainer.innerHTML += `
      <div class="rocket-item" data-rocket="${r.name}">
        <div class="rocket-body" style="height:${heightPercent}px;background:linear-gradient(180deg, ${r.color}, #888);"></div>
        <div class="rocket-label">${r.name}</div>
        <div style="font-size:0.6rem;color:var(--text-muted);">${r.height}m</div>
      </div>
    `;
  });

  // ── Rocket detail cards with images ──
  const cardsContainer = document.getElementById('rocket-cards');
  rockets.forEach(r => {
    cardsContainer.innerHTML += `
      <div class="glass-card rocket-image-card">
        <div class="rocket-img-wrapper">
          <img src="${r.image}" alt="${r.name}" loading="lazy" />
        </div>
        <h3 style="font-size:0.85rem;margin-bottom:0.3rem;">${r.name}</h3>
        <span class="badge" style="margin-bottom:0.8rem;">${r.organization} · ${r.era}</span>
        <p style="font-size:1rem;margin:0.8rem 0;">${r.description}</p>
        <div class="stat"><span class="stat-label">Height</span><span class="stat-value">${r.height} m</span></div>
        <div class="stat"><span class="stat-label">Payload</span><span class="stat-value">${r.payload}</span></div>
        <div class="stat"><span class="stat-label">Thrust</span><span class="stat-value">${r.thrust}</span></div>
        <div class="stat"><span class="stat-label">Engines</span><span class="stat-value" style="font-size:0.75rem;">${r.engines}</span></div>
        <div class="stat"><span class="stat-label">Success Rate</span><span class="stat-value" style="font-size:0.75rem;">${r.successRate}</span></div>
        <div class="stat"><span class="stat-label">Cost/Launch</span><span class="stat-value" style="font-size:0.75rem;">${r.cost}</span></div>
        <div class="stat"><span class="stat-label">First Flight</span><span class="stat-value" style="font-size:0.75rem;">${r.firstFlight}</span></div>
        <div class="stat"><span class="stat-label">Notable</span><span class="stat-value" style="font-size:0.75rem;">${r.missions}</span></div>
        <div style="margin-top:0.5rem;font-size:0.65rem;color:var(--text-muted);font-style:italic;">Source: ${r.source}</div>
      </div>
    `;
  });

  // ── ISS Stats ──
  const issStats = document.getElementById('iss-stats');
  const stats = [
    { label: 'Mass', value: spaceStationFacts.mass },
    { label: 'Length', value: spaceStationFacts.length },
    { label: 'Width', value: spaceStationFacts.width },
    { label: 'Speed', value: spaceStationFacts.orbitalSpeed },
    { label: 'Altitude', value: spaceStationFacts.altitude },
    { label: 'Orbits/Day', value: spaceStationFacts.orbitsPerDay },
    { label: 'Crew', value: spaceStationFacts.crewSize },
    { label: 'Countries', value: spaceStationFacts.countries },
    { label: 'Since', value: spaceStationFacts.launchYear },
  ];
  stats.forEach(s => {
    issStats.innerHTML += `
      <div class="glass-card" style="text-align:center;padding:1.2rem;">
        <div style="font-family:var(--font-display);font-size:0.8rem;color:var(--nebula-violet);font-weight:700;">${s.value}</div>
        <div style="font-size:0.85rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.1em;margin-top:0.4rem;">${s.label}</div>
      </div>
    `;
  });

  // ISS Facts
  const issFacts = document.getElementById('iss-facts');
  spaceStationFacts.facts.forEach(fact => {
    issFacts.innerHTML += `
      <div class="glass-card" style="padding:1rem;">
        <p style="font-size:1rem;color:var(--text-secondary);">${fact}</p>
      </div>
    `;
  });

  // ── Timeline ──
  const timeline = document.getElementById('timeline');
  spaceTimeline.forEach(item => {
    timeline.innerHTML += `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="year">${item.year}</div>
          <h4>${item.title}</h4>
          <p>${item.description}</p>
        </div>
      </div>
    `;
  });

  // ── Launch Frame Animation (scroll-based image sequence) ──
  const launchCanvas = document.getElementById('launch-canvas');
  if (launchCanvas) {
    launchCanvas.width = window.innerWidth;
    launchCanvas.height = window.innerHeight;
    const lctx = launchCanvas.getContext('2d');
    const totalFrames = 56;
    const frames = [];
    let framesLoaded = 0;

    // Preload all frames
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const num = String(i).padStart(2, '0');
      img.src = `/launch-frames/frame-${num}.jpg`;
      img.onload = () => {
        framesLoaded++;
        // Draw first frame once loaded
        if (i === 1 && launchCanvas) {
          drawFrame(img);
        }
      };
      frames.push(img);
    }

    function drawFrame(img) {
      const W = launchCanvas.width;
      const H = launchCanvas.height;
      lctx.clearRect(0, 0, W, H);

      // Calculate cover-fit dimensions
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

      lctx.drawImage(img, drawX, drawY, drawW, drawH);
    }

    let currentFrameIndex = 0;

    ScrollTrigger.create({
      trigger: '#launch-section',
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => {
        const frameIndex = Math.min(
          Math.floor(self.progress * totalFrames),
          totalFrames - 1
        );
        if (frameIndex !== currentFrameIndex && frames[frameIndex] && frames[frameIndex].complete) {
          currentFrameIndex = frameIndex;
          drawFrame(frames[frameIndex]);
        }
      }
    });

    // Show text at mid-scroll
    gsap.to('#launch-text', {
      opacity: 1,
      x: 0,
      scrollTrigger: {
        trigger: '#launch-section',
        start: '20% top',
        end: '40% top',
        scrub: 1,
      }
    });

    // Handle resize
    function handleResize() {
      launchCanvas.width = window.innerWidth;
      launchCanvas.height = window.innerHeight;
      if (frames[currentFrameIndex] && frames[currentFrameIndex].complete) {
        drawFrame(frames[currentFrameIndex]);
      }
    }
    window.addEventListener('resize', handleResize);
  }

  // ── GSAP Scroll Animations ──
  gsap.utils.toArray('.glass-card').forEach((card, i) => {
    gsap.from(card, {
      y: 40,
      opacity: 0,
      duration: 0.6,
      delay: i * 0.03,
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
      }
    });
  });

  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.from(item, {
      opacity: 0,
      x: i % 2 === 0 ? -40 : 40,
      duration: 0.6,
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
      }
    });
  });

  gsap.utils.toArray('.rocket-item').forEach((item, i) => {
    gsap.from(item, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.1,
      scrollTrigger: {
        trigger: '#rocket-compare-section',
        start: 'top 70%',
      }
    });
  });

  return () => {
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}
