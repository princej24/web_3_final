const Review = require('../models/Review');
const Game = require('../models/Game');

async function listReviews(req, res, next) {
  try {
    const reviews = await Review.find().populate('game');
    res.json(reviews);
  } catch (err) {
    next(err);
  }
}

async function getReview(req, res, next) {
  try {
    const review = await Review.findById(req.params.id).populate('game');
    if (!review) return res.status(404).json({ error: 'Review not found' });
    res.json(review);
  } catch (err) {
    next(err);
  }
}

async function createReview(req, res, next) {
  try {
    const payload = req.body;
    // ensure the game exists
    const game = await Game.findById(payload.game);
    if (!game) return res.status(400).json({ error: 'Game does not exist' });

    const created = await Review.create(payload);
    // push reference to game.reviews
    game.reviews = game.reviews || [];
    game.reviews.push(created._id);
    await game.save();

    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

async function updateReview(req, res, next) {
  try {
    const updated = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Review not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteReview(req, res, next) {
  try {
    const removed = await Review.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Review not found' });
    // remove reference from game
    await Game.findByIdAndUpdate(removed.game, { $pull: { reviews: removed._id } });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { listReviews, getReview, createReview, updateReview, deleteReview };
