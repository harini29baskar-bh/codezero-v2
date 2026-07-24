import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, getToken, setToken } from "../api";

const USER_KEY = "codezero:user";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { id, name, email }
  const [booting, setBooting] = useState(true);

  // Restore session from localStorage (token + cached user) on load.
  useEffect(() => {
    const token = getToken();
    const saved = localStorage.getItem(USER_KEY);
    if (token && saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        localStorage.removeItem(USER_KEY);
      }
    }
    setBooting(false);
  }, []);

  function persist(nextUser, token) {
    setUser(nextUser);
    setToken(token);
    if (nextUser) localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    else localStorage.removeItem(USER_KEY);
  }

  async function signup(name, email, password) {
    const cleanName = name.trim();
    if (!cleanName) throw new Error("Enter your name.");
    if (!email.trim()) throw new Error("Enter your email.");
    if (password.length < 6) throw new Error("Password must be at least 6 characters.");

    const { token, user: apiUser } = await api.register(cleanName, email.trim(), password);
    persist(apiUser, token);
  }

  async function login(_name, email, password) {
    if (!email.trim()) throw new Error("Enter your email.");
    if (!password) throw new Error("Enter your password.");

    const { token, user: apiUser } = await api.login(email.trim(), password);
    persist(apiUser, token);
  }

  async function logout() {
    persist(null, null);
  }

  const value = useMemo(() => ({ user, booting, signup, login, logout }), [user, booting]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
