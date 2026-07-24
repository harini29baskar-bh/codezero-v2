import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { signup, login } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "signup") {
        await signup(name, email, password);
      } else {
        await login(name, email, password);
      }
    } catch (err) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-screen">
      <div className="login-glow" />
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-mark">C0</div>
          <div>
            <div className="login-title">CodeZero V2</div>
            <div style={{ fontSize: 12, color: "var(--text-faint)" }}>
              200-problem DSA journey
            </div>
          </div>
        </div>
        <div className="login-sub">
          Real account, real security — your progress is tied to your login, not just a
          name on a screen.
        </div>

        <div className="login-tabs">
          <button
            type="button"
            className={"login-tab" + (mode === "login" ? " active" : "")}
            onClick={() => setMode("login")}
          >
            Log in
          </button>
          <button
            type="button"
            className={"login-tab" + (mode === "signup" ? " active" : "")}
            onClick={() => setMode("signup")}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={submit}>
          {mode === "signup" && (
            <div className="login-field">
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Karthik"
                autoComplete="name"
                required
              />
            </div>
          )}
          <div className="login-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
          <div className="login-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              minLength={6}
              required
            />
          </div>
          <button className="login-submit" disabled={busy}>
            {busy ? "One sec…" : mode === "signup" ? "Create account" : "Log in"}
          </button>
          {error && <div className="login-error">{error}</div>}
        </form>
      </div>
    </div>
  );
}
