const SESSION_KEY = "binaire-netflix-session";

export function getSession() {
  return localStorage.getItem(SESSION_KEY);
}

export function isAuthenticated() {
  return Boolean(getSession());
}

export function signInAsGuest() {
  localStorage.setItem(SESSION_KEY, "guest");
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY);
}
