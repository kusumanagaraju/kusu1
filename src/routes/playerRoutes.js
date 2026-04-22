const express = require('express');
const {
  createPlayer,
  getPlayers,
  getPlayerById,
  updatePlayer,
  deletePlayer,
  getPlayerStats
} = require('../controllers/playerController');

const validate = require('../middlewares/validate');
const { createPlayerSchema, updatePlayerSchema } = require('../validations/playerValidation');

const router = express.Router();

// Stats route must be before /:id to avoid "stats" being treated as an ID
router.get('/stats/all', getPlayerStats);

router
  .route('/')
  .post(validate(createPlayerSchema), createPlayer)
  .get(getPlayers);

router
  .route('/:id')
  .get(getPlayerById)
  .put(validate(updatePlayerSchema), updatePlayer)
  .delete(deletePlayer);

module.exports = router;
