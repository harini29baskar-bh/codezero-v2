import { PHASES } from "../data/phases";
import { PROBLEMS } from "../data/problems";
import { useProgress } from "../context/ProgressContext";
import ProblemCard from "./ProblemCard";

export default function ProblemTrail() {
  const { state, days, isPhaseUnlocked } = useProgress();

  const nextUnsolved = PROBLEMS.find((p) => !state.completed[p.n]);
  const hereN = nextUnsolved ? nextUnsolved.n : null;

  return (
    <div>
      {PHASES.map((ph) => {
        const unlocked = isPhaseUnlocked(ph.id);
        const phaseDays = days.filter((d) => d.phaseId === ph.id);
        return (
          <section className="phase-section" id={"phase-" + ph.id} key={ph.id}>
            <div className="phase-heading-row">
              <span className="phase-heading">
                Phase {ph.id} · {ph.heading}
              </span>
            </div>
            <div className="phase-learn">{ph.learn}</div>

            {!unlocked ? (
              <div className="phase-locked-banner">
                🔒 Finish Phase {ph.id - 1} to unlock this phase.
              </div>
            ) : (
              phaseDays.map((day) => {
                const dSolved = day.probs.filter((p) => state.completed[p.n]).length;
                const complete = dSolved === day.probs.length;
                const partial = dSolved > 0 && !complete;
                const hasHere = day.probs.some((p) => p.n === hereN);
                return (
                  <div
                    key={day.dayLabel}
                    className={
                      "day-node" + (complete ? " complete" : "") + (partial ? " partial" : "")
                    }
                  >
                    {hasHere && <div className="here-flag">◆</div>}
                    <div className="day-label-row">
                      <span className="day-label">{day.dayLabel}</span>
                    </div>
                    <div className="day-stamp">✓ DAY COMPLETE</div>
                    <div className="problem-row">
                      {day.probs.map((p) => (
                        <ProblemCard p={p} key={p.n} />
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </section>
        );
      })}
    </div>
  );
}
