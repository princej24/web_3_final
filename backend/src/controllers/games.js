const Game = require('../models/Game');
const Publisher = require('../models/Publisher');


async function listGames(req, res, next) {
  try {
    const games = await Game.find().populate('publisher');
    res.json(games);
  } catch (err) {
    next(err);
  }
}

async function getGame(req, res, next) {
  try {
    const game = await Game.findById(req.params.id).populate('publisher');
    if (!game) return res.status(404).json({ error: 'Game not found' });
    res.json(game);
  } catch (err) {
    next(err);
  }
}

async function createGame(req, res, next) {
  try {
    const payload = req.body;
    // If a publisher id is provided, ensure it exists
    if (payload.publisher) {
      const pub = await Publisher.findById(payload.publisher);
      if (!pub) return res.status(400).json({ error: 'Publisher does not exist' });
    }
    const created = await Game.create(payload);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

async function updateGame(req, res, next) {
  try {
    const updated = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Game not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteGame(req, res, next) {
  try {
    const removed = await Game.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Game not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { listGames, getGame, createGame, updateGame, deleteGame };
