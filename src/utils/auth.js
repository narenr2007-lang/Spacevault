// ═══════════════════════════════════════════
// CosmosVault — Auth Utilities (LocalStorage)
// ═══════════════════════════════════════════

const USERS_KEY = 'cosmosvault_users';
const SESSION_KEY = 'cosmosvault_session';

function getUsers() {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : {};
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function register(email, password) {
  const users = getUsers();
  const normalizedEmail = email.toLowerCase().trim();

  if (users[normalizedEmail]) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  if (password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters.' };
  }

  users[normalizedEmail] = {
    email: normalizedEmail,
    password: password, // In production, this would be hashed
    joinedAt: new Date().toISOString(),
    displayName: normalizedEmail.split('@')[0]
  };

  saveUsers(users);
  return { success: true };
}

export function login(email, password) {
  const users = getUsers();
  const normalizedEmail = email.toLowerCase().trim();
  const user = users[normalizedEmail];

  if (!user) {
    return { success: false, error: 'No account found with this email.' };
  }

  if (user.password !== password) {
    return { success: false, error: 'Incorrect password. Please try again.' };
  }

  // Create session
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    email: normalizedEmail,
    loggedInAt: new Date().toISOString()
  }));

  return { success: true, user };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function isLoggedIn() {
  return !!localStorage.getItem(SESSION_KEY);
}

export function getCurrentUser() {
  const session = localStorage.getItem(SESSION_KEY);
  if (!session) return null;

  const { email } = JSON.parse(session);
  const users = getUsers();
  return users[email] || null;
}

export function onAuthChange(callback) {
  // Simple polling for auth state changes
  let lastState = isLoggedIn();
  const interval = setInterval(() => {
    const currentState = isLoggedIn();
    if (currentState !== lastState) {
      lastState = currentState;
      callback(currentState);
    }
  }, 500);
  return () => clearInterval(interval);
}
