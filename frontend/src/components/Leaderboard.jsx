import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLeaderboard } from "../hooks/useLeaderboard";
import { PROBLEMS } from "../data/problems";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard({ open, onClose }) {
  const { user } = useAuth();
  const { entries, live } = useLeaderboard();
  const [prevRank, setPrevRank] = useState({});

  useEffect(() => {
    const ranks = {};
    entries.forEach((e, i) => (ranks[e.id] = i));
    setPrevRank(ranks);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entries.length]);

  return (
    <>
      <div className={"leaderboard-scrim" + (open ? " open" : "")} onClick={onClose} />
      <aside className={"leaderboard" + (open ? " open" : "")}>
        <div className="community-panel-header">
          <div>
            <span className="community-eyebrow">CLASS COMMUNITY</span>
            <h2>🏆 Leaderboard</h2>
            <span className={"live-dot" + (live ? "" : " offline")}>
              {live ? "Live · syncing with everyone" : "Connecting…"}
            </span>
          </div>
          <button className="community-close" onClick={onClose} aria-label="Close leaderboard">
            ×
          </button>
        </div>

        <div className="leaderboard-card">
          <div className="lb-entries">
            {entries.length === 0 && (
              <div className="lb-empty">
                No one's on the board yet — be the first to solve a problem!
              </div>
            )}
            {entries.map((e, i) => (
              <div
                key={e.id}
                className={
                  "lb-entry" +
                  (i === 0 ? " rank1" : i === 1 ? " rank2" : i === 2 ? " rank3" : "") +
                  (e.id === user?.id ? " me" : "")
                }
              >
                <span className="lb-rank mono">{i + 1}</span>
                <span className="lb-medal">{MEDALS[i] || "🎗️"}</span>
                <div>
                  <div className="lb-name">
                    {e.name}
                    {e.id === user?.id && <span className="you-tag">YOU</span>}
                  </div>
                  <div className="lb-sub">
                    {e.solved}/{PROBLEMS.length} solved · {e.streak}🔥 streak
                  </div>
                </div>
                <div className="lb-score">{e.xp} XP</div>
              </div>
            ))}
          </div>
        </div>

        <div className="motivation-card">
          <div className="motivation-kicker">PLACEMENT MODE</div>
          <strong>Small wins. Every day.</strong>
          <p>Two focused problems a day is enough to build serious momentum.</p>
        </div>
      </aside>
    </>
  );
}
