export const ENCOURAGEMENTS = [
  "Nice work! 🎯",
  "One step further 🚀",
  "That's the pattern locked in 🔒",
  "Trail marker cleared ✅",
  "Momentum building 🔥",
  "Solid. Keep climbing ⛰️",
  "You're on a roll 🌊",
  "Clean solve 💡",
  "Another one down 📌",
];

export const DAY_COMPLETE = [
  "Day crushed 🔥",
  "Both down — day complete 🏁",
  "Full day cleared 🎉",
  "Nailed the whole day 💪",
];

export const PHASE_COMPLETE = [
  "🎉 Phase complete! On to the next one.",
  "🏆 Whole phase cleared — incredible work!",
  "🚀 Phase done. You're unstoppable.",
];

// Rotates on the dashboard banner — small, honest, non-cringe motivation.
export const DAILY_QUOTES = [
  "Two problems today is a good day. That's it, that's the bar.",
  "You don't need to feel ready. Open one problem and start.",
  "Consistency beats intensity. Small reps, every day.",
  "Every 'easy' you solve today is a 'medium' you'll solve next month.",
  "The pattern only clicks after the 3rd or 4th rep. Keep going.",
  "Progress isn't a straight line. Showing up is the whole game.",
  "Future-you is being built by today's two problems.",
  "You've already solved harder things than this. Trust the process.",
  "Nobody remembers day 4. Everybody remembers day 200.",
  "Placements reward the people who didn't stop in week 3.",
];

// Badge/achievement definitions — id must be stable (used as storage key).
export const ACHIEVEMENTS = [
  { id: "first-blood", label: "First Blood", desc: "Solve your first problem", icon: "🩸", check: (s) => s.solved >= 1 },
  { id: "warm-up", label: "Warmed Up", desc: "Solve 10 problems", icon: "🔥", check: (s) => s.solved >= 10 },
  { id: "quarter", label: "Quarter Century", desc: "Solve 25 problems", icon: "🥉", check: (s) => s.solved >= 25 },
  { id: "half-ton", label: "Half Century", desc: "Solve 50 problems", icon: "🥈", check: (s) => s.solved >= 50 },
  { id: "century", label: "Century Club", desc: "Solve 100 problems — halfway!", icon: "🥇", check: (s) => s.solved >= 100 },
  { id: "elite-150", label: "Elite 150", desc: "Solve 150 problems", icon: "💎", check: (s) => s.solved >= 150 },
  { id: "legend", label: "200/200 Legend", desc: "Finish every single problem", icon: "👑", check: (s) => s.solved >= 200 },
  { id: "streak-3", label: "On Fire", desc: "3-day streak", icon: "🔥", check: (s) => s.streak >= 3 },
  { id: "streak-7", label: "Week Warrior", desc: "7-day streak", icon: "🌊", check: (s) => s.streak >= 7 },
  { id: "streak-14", label: "Unstoppable", desc: "14-day streak", icon: "⚡", check: (s) => s.streak >= 14 },
  { id: "streak-30", label: "Iron Will", desc: "30-day streak", icon: "🛡️", check: (s) => s.streak >= 30 },
  { id: "phase-1", label: "Foundation Set", desc: "Finish Phase 1", icon: "🌱", check: (s) => s.phasesDone >= 1 },
  { id: "phase-5", label: "Halfway Phases", desc: "Finish 5 phases", icon: "🧭", check: (s) => s.phasesDone >= 5 },
  { id: "phase-10", label: "All Phases Cleared", desc: "Finish all 10 phases", icon: "🏔️", check: (s) => s.phasesDone >= 10 },
];

export function levelFromXp(xp) {
  return Math.floor(xp / 100) + 1;
}
