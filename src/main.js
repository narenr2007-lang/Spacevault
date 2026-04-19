// ═══════════════════════════════════════════
// CosmosVault — App Entry Point
// ═══════════════════════════════════════════

import './styles/index.css';
import './styles/components.css';
import { initRouter, registerRoute } from './router.js';
import { initNavbar } from './components/navbar.js';
import { initStarfield } from './components/starfield.js';
import { renderHome } from './pages/home.js';
import { renderExplore } from './pages/explore.js';
import { renderMilkyWay } from './pages/milkyway.js';
import { renderConstellations } from './pages/constellations.js';
import { renderRockets } from './pages/rockets.js';
import { renderLogin } from './pages/login.js';
import { renderProfile } from './pages/profile.js';

// Register all routes
registerRoute('/', renderHome);
registerRoute('/explore', renderExplore);
registerRoute('/milkyway', renderMilkyWay);
registerRoute('/constellations', renderConstellations);
registerRoute('/rockets', renderRockets);
registerRoute('/login', renderLogin);
registerRoute('/profile', renderProfile);

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initNavbar();
  initRouter();
});
