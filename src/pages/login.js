// ═══════════════════════════════════════════
// CosmosVault — Login Page
// ═══════════════════════════════════════════

import { login, register } from '../utils/auth.js';
import { navigate } from '../router.js';

export function renderLogin(container) {
  let isRegisterMode = false;

  function render() {
    container.innerHTML = `
      <div class="login-page">
        <div class="glow-orb purple" style="top:20%;left:20%;"></div>
        <div class="glow-orb blue" style="bottom:20%;right:15%;"></div>
        <div class="glass-card login-card">
          <h2>${isRegisterMode ? 'Create Account' : 'Welcome Back'}</h2>
          <p class="subtitle">${isRegisterMode ? 'Join the cosmic exploration' : 'Sign in to your cosmos'}</p>
          <div class="error-msg" id="error-msg"></div>
          <div class="success-msg" id="success-msg"></div>
          <form id="auth-form">
            <div class="form-group">
              <label for="email">Email Address</label>
              <input type="email" id="email" placeholder="astronaut@cosmos.com" required autocomplete="email" />
            </div>
            <div class="form-group">
              <label for="password">Password</label>
              <input type="password" id="password" placeholder="••••••••" required minlength="6" autocomplete="${isRegisterMode ? 'new-password' : 'current-password'}" />
            </div>
            ${isRegisterMode ? `
              <div class="form-group">
                <label for="confirm-password">Confirm Password</label>
                <input type="password" id="confirm-password" placeholder="••••••••" required minlength="6" autocomplete="new-password" />
              </div>
            ` : ''}
            <button type="submit" class="btn btn-primary" style="width:100%;margin-top:0.5rem;">
              ${isRegisterMode ? 'Create Account' : 'Sign In'}
            </button>
          </form>
          <div class="toggle-mode">
            ${isRegisterMode
              ? 'Already have an account? <a id="toggle-auth">Sign In</a>'
              : 'Don\'t have an account? <a id="toggle-auth">Create one</a>'
            }
          </div>
        </div>
      </div>
    `;

    // Toggle between login and register
    document.getElementById('toggle-auth').addEventListener('click', () => {
      isRegisterMode = !isRegisterMode;
      render();
    });

    // Form submit
    document.getElementById('auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const errorEl = document.getElementById('error-msg');
      const successEl = document.getElementById('success-msg');

      errorEl.classList.remove('show');
      successEl.classList.remove('show');

      if (isRegisterMode) {
        const confirmPassword = document.getElementById('confirm-password').value;
        if (password !== confirmPassword) {
          errorEl.textContent = 'Passwords do not match.';
          errorEl.classList.add('show');
          return;
        }

        const result = register(email, password);
        if (result.success) {
          successEl.textContent = 'Account created! Signing you in...';
          successEl.classList.add('show');
          // Auto login after register
          setTimeout(() => {
            const loginResult = login(email, password);
            if (loginResult.success) {
              navigate('/');
            }
          }, 1000);
        } else {
          errorEl.textContent = result.error;
          errorEl.classList.add('show');
        }
      } else {
        const result = login(email, password);
        if (result.success) {
          successEl.textContent = 'Welcome back, explorer!';
          successEl.classList.add('show');
          setTimeout(() => navigate('/'), 800);
        } else {
          errorEl.textContent = result.error;
          errorEl.classList.add('show');
        }
      }
    });
  }

  render();
}
