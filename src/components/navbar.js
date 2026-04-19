// ═══════════════════════════════════════════
// CosmosVault — Navbar Component
// ═══════════════════════════════════════════

import { isLoggedIn, getCurrentUser, logout } from '../utils/auth.js';
import { navigate } from '../router.js';

export function initNavbar() {
  const navbar = document.getElementById('navbar');
  renderNavbar(navbar);

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Re-render on auth changes
  setInterval(() => {
    const authBtn = navbar.querySelector('.navbar-auth');
    if (authBtn) {
      updateAuthSection(authBtn);
    }
  }, 1000);
}

function renderNavbar(navbar) {
  navbar.className = 'navbar';
  navbar.innerHTML = `
    <div class="navbar-brand" onclick="location.hash='/'">
      <div class="logo-icon" style="font-family:var(--font-display);font-size:0.5rem;color:#fff;">CV</div>
      <span class="logo-text">CosmosVault</span>
    </div>
    <button class="navbar-toggle" id="nav-toggle" aria-label="Toggle navigation">
      <span></span><span></span><span></span>
    </button>
    <ul class="navbar-links" id="nav-links">
      <li><a href="#/">Home</a></li>
      <li><a href="#/explore">Explore</a></li>
      <li><a href="#/milkyway">Milky Way</a></li>
      <li><a href="#/constellations">Constellations</a></li>
      <li><a href="#/rockets">Rockets</a></li>
    </ul>
    <div class="navbar-auth" id="nav-auth"></div>
  `;

  // Mobile toggle
  const toggle = navbar.querySelector('#nav-toggle');
  const links = navbar.querySelector('#nav-links');
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  // Close mobile menu on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });

  updateAuthSection(navbar.querySelector('#nav-auth'));
}

function updateAuthSection(container) {
  if (isLoggedIn()) {
    const user = getCurrentUser();
    const initial = user?.displayName?.charAt(0).toUpperCase() || '?';
    container.innerHTML = `
      <button class="navbar-user-btn" id="profile-btn">
        <span class="navbar-user-avatar">${initial}</span>
        ${user?.displayName || 'User'}
      </button>
      <button class="btn-ghost" id="logout-btn">Logout</button>
    `;
    container.querySelector('#profile-btn').addEventListener('click', () => {
      navigate('/profile');
    });
    container.querySelector('#logout-btn').addEventListener('click', () => {
      logout();
      navigate('/');
      // Force re-render navbar
      updateAuthSection(container);
    });
  } else {
    container.innerHTML = `
      <a href="#/login" class="btn btn-secondary" style="padding:0.4rem 1rem;font-size:0.7rem;">
        Login
      </a>
    `;
  }
}
