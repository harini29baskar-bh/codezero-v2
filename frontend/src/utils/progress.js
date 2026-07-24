import { PROBLEMS } from "../data/problems";
import { PHASES } from "../data/phases";

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function computeStreak(dates) {
  const set = new Set(dates || []);
  if (set.size === 0) return 0;
  let d = new Date();
  if (!set.has(todayISO())) {
    d.setDate(d.getDate() - 1);
  }
  let streak = 0;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const iso = d.toISOString().slice(0, 10);
    if (set.has(iso)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  return streak;
}

export function solvedCountOf(completed) {
  return Object.values(completed || {}).filter(Boolean).length;
}

export function isPhaseUnlocked(phaseId, completed) {
  if (phaseId === 1) return true;
  const prevProbs = PROBLEMS.filter((p) => p.phaseId === phaseId - 1);
  if (!prevProbs.length) return true;
  return prevProbs.every((p) => completed[p.n]);
}

export function phasesCompletedCount(completed) {
  return PHASES.filter((ph) => {
    const probs = PROBLEMS.filter((p) => p.phaseId === ph.id);
    return probs.length > 0 && probs.every((p) => completed[p.n]);
  }).length;
}

export function buildDays() {
  const days = [];
  let dayCounter = 0;
  PHASES.forEach((ph) => {
    const probs = PROBLEMS.filter((p) => p.phaseId === ph.id);
    for (let i = 0; i < probs.length; i += 2) {
      dayCounter++;
      days.push({
        phaseId: ph.id,
        dayLabel: "Day " + dayCounter,
        probs: probs.slice(i, i + 2),
      });
    }
  });
  return days;
}

export function slugUrl(p) {
  return `https://leetcode.com/problems/${p.slug}/`;
}

export function statsFromCompleted(completed, dates) {
  const solved = solvedCountOf(completed);
  return {
    solved,
    xp: solved * 10,
    streak: computeStreak(dates),
    phasesDone: phasesCompletedCount(completed),
  };
}
