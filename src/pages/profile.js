// ═══════════════════════════════════════════
// CosmosVault — User Profile Page
// ═══════════════════════════════════════════

import { getCurrentUser, logout, isLoggedIn } from '../utils/auth.js';
import { navigate } from '../router.js';

export function renderProfile(container) {
  if (!isLoggedIn()) {
    navigate('/login');
    return;
  }

  const user = getCurrentUser();
  if (!user) {
    navigate('/login');
    return;
  }

  const initial = user.displayName?.charAt(0).toUpperCase() || '?';
  const joinDate = new Date(user.joinedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  container.innerHTML = `
    <div class="profile-page">
      <div class="glow-orb purple" style="top:15%;right:20%;"></div>
      <div class="glow-orb blue" style="bottom:25%;left:15%;"></div>
      <div class="glass-card profile-card">
        <div class="profile-avatar">${initial}</div>
        <div class="profile-info">
          <div class="profile-name">${user.displayName}</div>
          <div class="profile-email">${user.email}</div>
          <div class="profile-joined">Explorer since ${joinDate}</div>
        </div>
        <div class="divider" style="margin:1.5rem auto;"></div>
        <h4 style="font-size:0.9rem;margin-bottom:1rem;color:var(--text-muted);">Your Cosmos Stats</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(80px, 1fr));gap:1rem;margin-bottom:2rem;width:100%;">
          <div style="text-align:center;">
            <div style="font-family:var(--font-display);font-size:1.5rem;color:var(--nebula-violet);">∞</div>
            <div style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;">Stars Viewed</div>
          </div>
          <div style="text-align:center;">
            <div style="font-family:var(--font-display);font-size:1.5rem;color:var(--stellar-cyan);">88</div>
            <div style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;">Constellations</div>
          </div>
          <div style="text-align:center;">
            <div style="font-family:var(--font-display);font-size:1.5rem;color:var(--star-gold);">8</div>
            <div style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;">Planets</div>
          </div>
        </div>
        <div class="hero-buttons" style="justify-content:center;">
          <a href="#/explore" class="btn btn-primary" style="font-size:0.75rem;">Continue Exploring</a>
          <button class="btn btn-secondary" id="logout-btn" style="font-size:0.75rem;">Logout</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('logout-btn').addEventListener('click', () => {
    logout();
    navigate('/');
  });
}
