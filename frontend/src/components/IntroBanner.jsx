import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";
import { PROBLEMS } from "../data/problems";
import { DAILY_QUOTES } from "../data/messages";
import { computeStreak } from "../utils/progress";

const MILESTONES = [10, 25, 50, 75, 100, 150, 200];

export default function IntroBanner() {
  const { user } = useAuth();
  const { state, stats, days } = useProgress();
  const [quoteIdx, setQuoteIdx] = useState(() => Math.floor(Math.random() * DAILY_QUOTES.length));

  useEffect(() => {
    const t = setInterval(() => {
      setQuoteIdx((i) => (i + 1) % DAILY_QUOTES.length);
    }, 8000);
    return () => clearInterval(t);
  }, []);

  const total = PROBLEMS.length;
  const pct = Math.round((stats.solved / total) * 100);
  const nextMilestone = MILESTONES.find((x) => x > stats.solved) || 200;
  const remaining = Math.max(0, nextMilestone - stats.solved);
  const nextDay = days.find((d) => d.probs.some((p) => !state.completed[p.n]));
  const todayDone = nextDay ? nextDay.probs.filter((p) => state.completed[p.n]).length : 2;
  const todayTotal = nextDay ? nextDay.probs.length : 2;

  function scrollToNext() {
    if (!nextDay) return;
    document
      .getElementById("phase-" + nextDay.phaseId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="intro">
      <h1>Welcome back, {user?.name}.</h1>
      <div className="quote-rotator">
        <span key={quoteIdx}>“{DAILY_QUOTES[quoteIdx]}”</span>
      </div>

      <div className="mission-card">
        <div className="mission-top">
          <div>
            <div className="mission-kicker">TODAY'S MISSION</div>
            <div className="mission-title">
              {nextDay ? `${nextDay.dayLabel} · Keep the momentum going` : "Roadmap complete 🎉"}
            </div>
            <div className="mission-sub">
              {nextDay
                ? `Solve your next focused set and protect your ${computeStreak(state.dates)} day streak.`
                : "You cleared all 200 problems. Incredible consistency."}
            </div>
          </div>
          <div className="mission-count">
            {todayDone}/{todayTotal} TODAY
          </div>
        </div>
        <div className="mission-progress">
          <span style={{ width: `${pct}%` }} />
        </div>
        <div className="milestone-line">
          <span>
            <strong>
              {stats.solved}/{total}
            </strong>{" "}
            problems completed · {pct}% overall
          </span>
          <span>
            {remaining ? (
              <>
                <strong>{remaining}</strong> to {nextMilestone} milestone
              </>
            ) : (
              <strong>Mastered</strong>
            )}
          </span>
        </div>
        {nextDay && (
          <button className="continue-btn" onClick={scrollToNext}>
            Continue where you left off →
          </button>
        )}
      </div>
    </div>
  );
}
