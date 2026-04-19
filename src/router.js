// ═══════════════════════════════════════════
// CosmosVault — Hash-based SPA Router
// ═══════════════════════════════════════════

const routes = {};
let currentCleanup = null;

export function registerRoute(path, handler) {
  routes[path] = handler;
}

export function navigate(path) {
  window.location.hash = path;
}

export function getCurrentRoute() {
  return window.location.hash.slice(1) || '/';
}

async function handleRoute() {
  const path = getCurrentRoute();
  const container = document.getElementById('page-content');
  
  // Run cleanup from previous page
  if (currentCleanup && typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  const handler = routes[path] || routes['/'];
  if (handler) {
    container.innerHTML = '';
    container.classList.remove('page-enter');
    // Force reflow
    void container.offsetWidth;
    container.classList.add('page-enter');
    const cleanup = await handler(container);
    if (typeof cleanup === 'function') {
      currentCleanup = cleanup;
    }
  }

  // Update active nav link
  document.querySelectorAll('.navbar-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === `#${path}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Scroll to top
  window.scrollTo(0, 0);
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  // Handle initial load
  if (!window.location.hash) {
    window.location.hash = '/';
  }
  handleRoute();
}
