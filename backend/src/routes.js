const express = require('express');
const { publishers, games, reviews } = require('./controllers');

const router = express.Router();

// Publishers
router.get('/publishers', publishers.list);
router.get('/publishers/:id', publishers.get);
router.post('/publishers', publishers.create);
router.put('/publishers/:id', publishers.update);
router.delete('/publishers/:id', publishers.delete);

// Games
router.get('/games', games.list);
router.get('/games/:id', games.get);
router.post('/games', games.create);
router.put('/games/:id', games.update);
router.delete('/games/:id', games.delete);

// Reviews
router.get('/reviews', reviews.list);
router.get('/reviews/:id', reviews.get);
router.post('/reviews', reviews.create);
router.put('/reviews/:id', reviews.update);
router.delete('/reviews/:id', reviews.delete);

module.exports = router;