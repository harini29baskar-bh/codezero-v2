import { useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";
import { PROBLEMS } from "../data/problems";
import { levelFromXp } from "../data/messages";

export default function Header({ onOpenStats }) {
  const { user, logout } = useAuth();
  const { stats, resetProgress } = useProgress();
  const total = PROBLEMS.length;

  const pct = total ? stats.solved / total : 0;
  const r = 19;
  const circumference = 2 * Math.PI * r;
  const dashoffset = (circumference * (1 - pct)).toFixed(1);
  const level = useMemo(() => levelFromXp(stats.xp), [stats.xp]);

  function handleReset() {
    if (confirm("Reset all your progress? This can't be undone.")) {
      resetProgress();
    }
  }

  return (
    <header>
      <div className="header-inner">
        <div className="brand">
          <div className="brand-mark">C0</div>
          <div className="brand-text">
            <div className="title">CodeZero V2</div>
            <div className="subtitle">200-problem DSA journey</div>
          </div>
        </div>

        <div className="stats-strip">
          <div className="user-switch">
            <span className="playing-lbl">CODING AS</span>
            <div className="user-select-trigger">
              <span className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</span>
              <span className="user-select-name">{user?.name}</span>
            </div>
          </div>

          <div className="stat">
            <div className="val">
              {stats.solved}/{total}
            </div>
            <div className="lbl">Solved</div>
          </div>
          <div className="stat">
            <div className="val streak-val">{stats.streak}🔥</div>
            <div className="lbl">Streak</div>
          </div>
          <div className="stat">
            <div className="val">{stats.xp}</div>
            <div className="lbl">XP</div>
          </div>

          <div className="level-pill" onClick={onOpenStats} style={{ cursor: "pointer" }}>
            ⭐ Lvl {level}
          </div>

          <div className="ring-wrap" title="Tap for full stats" onClick={onOpenStats}>
            <svg width="46" height="46" viewBox="0 0 46 46">
              <circle cx="23" cy="23" r={r} fill="none" stroke="#282D35" strokeWidth="4" />
              <circle
                id="ring-fill"
                cx="23"
                cy="23"
                r={r}
                fill="none"
                stroke="#F2B705"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={circumference.toFixed(1)}
                strokeDashoffset={dashoffset}
              />
            </svg>
            <div className="ring-pct">{Math.round(pct * 100)}%</div>
          </div>

          <button className="reset-btn" onClick={handleReset}>
            Reset
          </button>
          <button className="logout-btn" onClick={logout}>
            Switch
          </button>
        </div>
      </div>
    </header>
  );
}
