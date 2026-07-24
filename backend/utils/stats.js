// Mirrors the logic in the frontend's src/utils/progress.js so numbers
// (XP, streak, solved count) match exactly between the app and the leaderboard.

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function computeStreak(dates) {
  const set = new Set(dates || []);
  if (set.size === 0) return 0;
  const d = new Date();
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

function solvedCountOf(completed) {
  const obj = completed instanceof Map ? Object.fromEntries(completed) : completed || {};
  return Object.values(obj).filter(Boolean).length;
}

function statsFromProgress(doc) {
  const completed = doc?.completed || {};
  const dates = doc?.dates || [];
  const solved = solvedCountOf(completed);
  return {
    solved,
    xp: solved * 10,
    streak: computeStreak(dates),
  };
}

module.exports = { todayISO, computeStreak, solvedCountOf, statsFromProgress };
