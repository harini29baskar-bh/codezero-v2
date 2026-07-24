const r = require('express').Router();
const c = require('../controllers/progressController');
const auth = require('../middleware/auth');

// Order matters: /leaderboard/all must come before /:userId or Express
// would treat "leaderboard" as a :userId value.
r.get('/leaderboard/all', c.getLeaderboard);
r.post('/', auth, c.saveProgress);
r.get('/:userId', auth, c.getProgress);
r.delete('/reset', auth, c.resetProgress);

module.exports = r;
