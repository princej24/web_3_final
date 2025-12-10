const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/games');

router.get('/', ctrl.listGames);
router.get('/:id', ctrl.getGame);
router.post('/', ctrl.createGame);
router.put('/:id', ctrl.updateGame);
router.delete('/:id', ctrl.deleteGame);

module.exports = router;
