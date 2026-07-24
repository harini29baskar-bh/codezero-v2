import { PHASES } from "../data/phases";
import { PROBLEMS } from "../data/problems";
import { useProgress } from "../context/ProgressContext";
import { useFeedback } from "../context/FeedbackContext";

export default function Sidebar() {
  const { state, isPhaseUnlocked } = useProgress();
  const { notify } = useFeedback();

  function goTo(ph, unlocked) {
    if (!unlocked) {
      notify(`Finish Phase ${ph.id - 1} first to unlock this.`);
      return;
    }
    document
      .getElementById("phase-" + ph.id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <nav className="sidebar">
      <div className="sidebar-title">Phases</div>
      {PHASES.map((ph) => {
        const probs = PROBLEMS.filter((p) => p.phaseId === ph.id);
        const solved = probs.filter((p) => state.completed[p.n]).length;
        const pct = Math.round((solved / probs.length) * 100);
        const isDone = solved === probs.length;
        const unlocked = isPhaseUnlocked(ph.id);
        return (
          <div
            key={ph.id}
            className={
              "phase-nav-item" + (isDone ? " done" : "") + (unlocked ? "" : " locked")
            }
            onClick={() => goTo(ph, unlocked)}
          >
            <div className="phase-nav-top">
              <span className="phase-nav-name">
                {unlocked ? "" : "🔒 "}
                {ph.id}. {ph.heading}
              </span>
            </div>
            <div className="phase-nav-top">
              <span className="phase-nav-frac mono">
                {unlocked ? `${solved}/${probs.length}` : "Locked"}
              </span>
            </div>
            <div className="phase-nav-bar">
              <div
                className="phase-nav-bar-fill"
                style={{ width: `${unlocked ? pct : 0}%` }}
              />
            </div>
          </div>
        );
      })}
    </nav>
  );
}
