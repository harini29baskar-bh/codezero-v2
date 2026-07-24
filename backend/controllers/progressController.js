const Progress = require('../models/Progress');
const User = require('../models/User');
const { statsFromProgress } = require('../utils/stats');

// POST /api/progress  (auth required)
// body: { completed: { [problemNumber]: true }, dates: ["2026-07-23", ...] }
// Always saves against the logged-in user (req.user.id) — a user can only ever
// write their own progress.
async function saveProgress(req, res, next) {
  try {
    const { completed = {}, dates = [] } = req.body;

    const doc = await Progress.findOneAndUpdate(
      { user: req.user.id },
      { completed, dates },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );

    res.json({
      completed: Object.fromEntries(doc.completed || []),
      dates: doc.dates,
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/progress/:userId  (auth required — can only read your own progress)
async function getProgress(req, res, next) {
  try {
    if (req.params.userId !== req.user.id) {
      return res.status(403).json({ message: 'You can only view your own progress.' });
    }

    const doc = await Progress.findOne({ user: req.params.userId });
    if (!doc) {
      return res.json({ completed: {}, dates: [] });
    }

    res.json({
      completed: Object.fromEntries(doc.completed || []),
      dates: doc.dates,
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/progress/leaderboard/all  (public)
async function getLeaderboard(req, res, next) {
  try {
    const docs = await Progress.find().populate('user', 'name');
    const entries = docs
      .filter((doc) => doc.user) // skip orphaned docs
      .map((doc) => {
        const stats = statsFromProgress(doc);
        return {
          id: doc.user._id,
          name: doc.user.name,
          solved: stats.solved,
          xp: stats.xp,
          streak: stats.streak,
        };
      })
      .sort((a, b) => b.solved - a.solved || b.streak - a.streak);

    res.json(entries);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/progress/reset  (auth required — always resets your own progress)
async function resetProgress(req, res, next) {
  try {
    const doc = await Progress.findOneAndUpdate(
      { user: req.user.id },
      { completed: {}, dates: [] },
      { new: true, upsert: true },
    );

    res.json({ completed: {}, dates: doc.dates });
  } catch (err) {
    next(err);
  }
}

module.exports = { saveProgress, getProgress, getLeaderboard, resetProgress };
