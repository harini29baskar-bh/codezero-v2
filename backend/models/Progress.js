const mongoose = require('mongoose');

// One progress document per user. `completed` is a map of problemNumber -> true,
// `dates` is a list of ISO date strings (YYYY-MM-DD) the user solved something on.
// This mirrors the shape the React frontend already keeps in local state, so the
// frontend can sync with a single GET/POST instead of per-problem calls.
const progressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    completed: { type: Map, of: Boolean, default: {} },
    dates: { type: [String], default: [] },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Progress', progressSchema);
