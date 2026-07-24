import { useProgress } from "../context/ProgressContext";
import { ACHIEVEMENTS, levelFromXp } from "../data/messages";

export default function StatsModal({ open, onClose }) {
  const { stats, unlockedAchievements } = useProgress();
  const level = levelFromXp(stats.xp);
  const xpIntoLevel = stats.xp % 100;

  return (
    <div className={"modal-scrim" + (open ? " open" : "")} onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-title">Your stats</div>
        <div className="modal-sub">
          Level {level} · {xpIntoLevel}/100 XP to level {level + 1} · {stats.phasesDone}/10 phases
          cleared
        </div>
        <div className="mission-progress" style={{ marginBottom: 22 }}>
          <span style={{ width: `${xpIntoLevel}%` }} />
        </div>
        <div className="modal-title" style={{ fontSize: 15, marginBottom: 12 }}>
          Achievements ({unlockedAchievements.size}/{ACHIEVEMENTS.length})
        </div>
        <div className="badge-grid">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = unlockedAchievements.has(a.id);
            return (
              <div key={a.id} className={"badge-tile" + (unlocked ? " unlocked" : "")}>
                <span className="icon">{a.icon}</span>
                <div className="label">{a.label}</div>
                <div className="desc">{a.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
