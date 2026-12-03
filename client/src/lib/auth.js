// client/src/lib/auth.js
//
// localStorage helpers for the access token and the signed-in user.
// Components should not call these directly: they use useAuth() from
// auth-context.js, which keeps React state and storage in step.

const TOKEN_KEY = "inkwell_access_token";
const USER_KEY = "inkwell_user";

// Save authentication token
export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

// Get authentication token
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Remove authentication token
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Save logged-in user information
export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

// Get logged-in user information
export function getUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null; // corrupted value: treat as signed out
  }
}

// Remove logged-in user information
export function clearUser() {
  localStorage.removeItem(USER_KEY);
}