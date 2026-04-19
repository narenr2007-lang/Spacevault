// ═══════════════════════════════════════════
// CosmosVault — Home Page
// ═══════════════════════════════════════════

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { solarSystemData, galaxyTypes } from '../data/space-content.js';

gsap.registerPlugin(ScrollTrigger);

export function renderHome(container) {
  container.innerHTML = `
    <section class="hero" id="hero">
      <div class="glow-orb purple" style="top:10%;left:15%"></div>
      <div class="glow-orb blue" style="top:60%;right:10%"></div>
      <div class="glow-orb pink" style="bottom:10%;left:40%"></div>
      <span class="badge hero-badge">Discover the Cosmos</span>
      <h1>Explore the <span class="gradient-text">Universe</span></h1>
      <p class="hero-subtitle">Journey through galaxies, witness supernovae, explore constellations, and uncover the mysteries of the cosmos — all in one immersive, interactive experience.</p>
      <div class="hero-buttons">
        <a href="#/explore" class="btn btn-primary">Start Exploring</a>
        <a href="#/constellations" class="btn btn-secondary">Star Map</a>
      </div>
      <div class="hero-stats">
        <div class="hero-stat">
          <div class="number" data-count="200">0</div>
          <div class="label">Billion Stars</div>
        </div>
        <div class="hero-stat">
          <div class="number" data-count="88">0</div>
          <div class="label">Constellations</div>
        </div>
        <div class="hero-stat">
          <div class="number" data-count="5500">0</div>
          <div class="label">Exoplanets</div>
        </div>
        <div class="hero-stat">
          <div class="number" data-count="2">0</div>
          <div class="label">Trillion Galaxies</div>
        </div>
      </div>
      <div class="scroll-indicator">
        <span>Scroll to explore</span>
        <div class="arrow"></div>
      </div>
    </section>

    <section class="section" id="solar-system">
      <div class="section-header">
        <span class="badge">Our Neighborhood</span>
        <h2>The Solar System</h2>
        <p>Eight magnificent worlds orbiting our star, each with unique characteristics that have captivated humanity for millennia.</p>
      </div>
      <div class="solar-system-visual" id="solar-visual">
        <canvas id="solar-canvas"></canvas>
      </div>
      <div class="grid grid-4" id="planet-cards"></div>
    </section>

    <section class="section" id="features-section">
      <div class="section-header">
        <span class="badge">What Awaits You</span>
        <h2>Explore the Cosmos</h2>
        <p>Dive into interactive experiences that bring the universe to life.</p>
      </div>
      <div class="grid grid-3" id="feature-cards"></div>
    </section>

    <section class="section" id="galaxy-types-section">
      <div class="section-header">
        <span class="badge">Galaxy Classification</span>
        <h2>Types of Galaxies</h2>
        <p>Galaxies come in a stunning variety of shapes and sizes across the observable universe.</p>
      </div>
      <div class="grid grid-2" id="galaxy-cards"></div>
    </section>

    <section class="section" id="cta-section">
      <div class="section-header">
        <h2>Ready to Explore?</h2>
        <p>Begin your journey through the cosmos with our interactive experiences.</p>
      </div>
      <div class="hero-buttons">
        <a href="#/milkyway" class="btn btn-primary">Milky Way Explorer</a>
        <a href="#/rockets" class="btn btn-secondary">Rockets & Space</a>
      </div>
    </section>
  `;

  // Render planet cards
  const planetCardsContainer = document.getElementById('planet-cards');
  solarSystemData.forEach(planet => {
    planetCardsContainer.innerHTML += `
      <div class="glass-card feature-card planet-card">
        <div class="card-glow"></div>
        <div class="planet-orb" style="background:${planet.color};width:50px;height:50px;border-radius:50%;margin-bottom:1rem;box-shadow:0 0 20px ${planet.color}50;"></div>
        <h3>${planet.name}</h3>
        <p style="font-size:1rem;margin-bottom:0.5rem;"><strong>${planet.type}</strong></p>
        <p style="font-size:1rem;">${planet.fact}</p>
        <div style="margin-top:0.8rem;display:flex;gap:1rem;flex-wrap:wrap;">
          <span style="font-size:0.85rem;color:var(--text-muted);">${planet.diameter}</span>
          <span style="font-size:0.85rem;color:var(--text-muted);">${planet.moons} moon${planet.moons !== 1 ? 's' : ''}</span>
        </div>
      </div>
    `;
  });

  // Feature cards
  const features = [
    { title: 'Milky Way Explorer', desc: 'Navigate our galaxy, zoom into stars, and discover the structure of the Milky Way.', link: '#/milkyway' },
    { title: 'Constellation Explorer', desc: 'Traverse the night sky, warp to constellations, and learn their ancient mythology.', link: '#/constellations' },
    { title: 'Interactive Space Journey', desc: 'Scroll through binary stars, supernovae, black holes, and more with stunning animations.', link: '#/explore' },
    { title: 'Rockets & Space Stations', desc: 'From Saturn V to Starship — explore the machines that take us to the stars.', link: '#/rockets' },
    { title: 'Black Holes', desc: 'Peer into the abyss where space and time break down, and nothing can escape.', link: '#/explore' },
    { title: 'Comets & Asteroids', desc: 'Follow the wanderers of our solar system on their elliptical journeys around the Sun.', link: '#/explore' },
  ];

  const featureCardsContainer = document.getElementById('feature-cards');
  features.forEach(f => {
    featureCardsContainer.innerHTML += `
      <a href="${f.link}" class="glass-card feature-card" style="text-decoration:none;">
        <div class="card-glow"></div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </a>
    `;
  });

  // Galaxy type cards
  const galaxyCardsContainer = document.getElementById('galaxy-cards');
  galaxyTypes.forEach((g, i) => {
    galaxyCardsContainer.innerHTML += `
      <div class="glass-card feature-card">
        <div class="card-glow"></div>
        <h3>${g.name} Galaxy</h3>
        <p style="font-size:1rem;margin-bottom:0.5rem;color:var(--star-gold);">Example: ${g.example}</p>
        <p>${g.description}</p>
      </div>
    `;
  });

  // Animate stats counter
  const counters = document.querySelectorAll('.hero-stat .number');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count);
    gsap.fromTo(counter, { innerText: 0 }, {
      innerText: target,
      duration: 2,
      ease: 'power1.out',
      snap: { innerText: 1 },
      scrollTrigger: {
        trigger: counter,
        start: 'top 85%',
      },
      onUpdate: function() {
        const val = Math.ceil(this.targets()[0].innerText);
        counter.textContent = val.toLocaleString();
      }
    });
  });

  // Draw solar system canvas
  drawSolarSystem();

  // GSAP scroll animations
  gsap.utils.toArray('.glass-card').forEach((card, i) => {
    gsap.from(card, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.05,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
      }
    });
  });

  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
      }
    });
  });

  return () => {
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}

function drawSolarSystem() {
  const canvas = document.getElementById('solar-canvas');
  if (!canvas) return;
  const container = canvas.parentElement;
  const containerWidth = container.clientWidth || 900;
  const W = Math.min(containerWidth, 900);
  const H = Math.min(Math.round(W * 0.556), 500); // Maintain ~16:9-ish aspect ratio
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const cx = W * 0.12;
  const cy = H / 2;

  // Scale orbit radii based on canvas size
  const scaleFactor = W / 900;
  const planets = solarSystemData.map((p, i) => ({
    ...p,
    orbitRadius: (60 + i * 45) * scaleFactor,
    angle: Math.random() * Math.PI * 2,
    speed: 0.003 / (i + 1),
    size: [5, 7, 8, 6, 18, 15, 12, 11][i] * Math.max(scaleFactor, 0.5)
  }));

  function animate() {
    ctx.clearRect(0, 0, W, H);

    // Sun
    const sunRadius = 30 * Math.max(scaleFactor, 0.5);
    const sunGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, sunRadius);
    sunGrad.addColorStop(0, '#fff8e0');
    sunGrad.addColorStop(0.3, '#ffd700');
    sunGrad.addColorStop(0.7, '#ff8c00');
    sunGrad.addColorStop(1, 'rgba(255, 140, 0, 0)');
    ctx.beginPath();
    ctx.arc(cx, cy, sunRadius, 0, Math.PI * 2);
    ctx.fillStyle = sunGrad;
    ctx.fill();

    // Sun glow
    const sunGlowRadius = sunRadius * 2;
    const sunGlow = ctx.createRadialGradient(cx, cy, sunRadius * 0.66, cx, cy, sunGlowRadius);
    sunGlow.addColorStop(0, 'rgba(255, 200, 50, 0.15)');
    sunGlow.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(cx, cy, sunGlowRadius, 0, Math.PI * 2);
    ctx.fillStyle = sunGlow;
    ctx.fill();

    // Orbits and planets
    planets.forEach(p => {
      // Orbit path
      ctx.beginPath();
      ctx.ellipse(cx, cy, p.orbitRadius, p.orbitRadius * 0.4, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Planet position
      p.angle += p.speed;
      const px = cx + Math.cos(p.angle) * p.orbitRadius;
      const py = cy + Math.sin(p.angle) * p.orbitRadius * 0.4;

      // Planet glow
      const glow = ctx.createRadialGradient(px, py, 0, px, py, p.size * 2);
      glow.addColorStop(0, p.color + '40');
      glow.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(px, py, p.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Planet body
      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Saturn's ring
      if (p.name === 'Saturn') {
        ctx.beginPath();
        ctx.ellipse(px, py, p.size * 1.8, p.size * 0.4, -0.3, 0, Math.PI * 2);
        ctx.strokeStyle = p.color + 'aa';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });

    requestAnimationFrame(animate);
  }

  animate();
}
