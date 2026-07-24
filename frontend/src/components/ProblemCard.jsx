import { useState } from "react";
import { useProgress } from "../context/ProgressContext";
import { slugUrl } from "../utils/progress";

export default function ProblemCard({ p }) {
  const { state, toggleProblem } = useProgress();
  const isSolved = Boolean(state.completed[p.n]);
  const [particles, setParticles] = useState([]);

  function handleToggle(e) {
    e.preventDefault();
    if (!isSolved) {
      const n = 10;
      const next = Array.from({ length: n }, (_, i) => {
        const angle = (Math.PI * 2 * i) / n;
        const dist = 28 + Math.random() * 16;
        return {
          id: `${Date.now()}-${i}`,
          dx: Math.cos(angle) * dist + "px",
          dy: Math.sin(angle) * dist + "px",
        };
      });
      setParticles(next);
      setTimeout(() => setParticles([]), 650);
    }
    toggleProblem(p.n);
  }

  return (
    <div className={"card" + (isSolved ? " solved" : "")}>
      <button className="chk" aria-label="Mark solved" onClick={handleToggle}>
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M4 12.5L9.5 18L20 6"
            stroke="#0F1113"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className="card-body">
        <div className="card-top">
          <span className="lc-num mono">#{p.lc}</span>
          <span className={"badge " + p.level}>{p.level}</span>
          <span className="topic-tag">{p.topic}</span>
          <span className="pattern-tag">{p.pattern}</span>
        </div>
        <a className="prob-title" href={slugUrl(p)} target="_blank" rel="noopener noreferrer">
          <span className="title-text">{p.title}</span>
          <svg className="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <path d="M15 3h6v6" />
            <path d="M10 14L21 3" />
          </svg>
        </a>
      </div>
      <div className="burst">
        {particles.map((pt) => (
          <span key={pt.id} className="particle" style={{ "--dx": pt.dx, "--dy": pt.dy }} />
        ))}
      </div>
    </div>
  );
}
