// Small fetch wrapper for talking to the CodeZero Express/MongoDB backend.
// Set VITE_API_URL in .env to point at your backend (see .env.example).

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5001/api";
const TOKEN_KEY = "codezero:token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    throw new Error("Can't reach the server — is the backend running?");
  }

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json().catch(() => ({})) : null;

  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  register: (name, email, password) =>
    request("/users/register", { method: "POST", body: { name, email, password }, auth: false }),
  login: (email, password) =>
    request("/users/login", { method: "POST", body: { email, password }, auth: false }),
  getProgress: (userId) => request(`/progress/${userId}`),
  saveProgress: (completed, dates) =>
    request("/progress", { method: "POST", body: { completed, dates } }),
  resetProgress: () => request("/progress/reset", { method: "DELETE" }),
  getLeaderboard: () => request("/progress/leaderboard/all", { auth: false }),
};
