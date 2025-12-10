const mongoose = require('mongoose');

const PublisherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: String,
  foundedYear: Number,
});
const Publisher = mongoose.model('Publisher', PublisherSchema);

const GameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  publisher: { type: mongoose.Schema.Types.ObjectId, ref: 'Publisher' },
  releaseDate: Date,
  platforms: [String],
  genres: [String],
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
  createdAt: { type: Date, default: Date.now },
});
const Game = mongoose.model('Game', GameSchema);

const ReviewSchema = new mongoose.Schema({
  game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true },
  reviewerName: { type: String, required: true },
  rating: { type: Number, required: true, min: 0, max: 10 },
  comment: String,
  date: { type: Date, default: Date.now },
});
const Review = mongoose.model('Review', ReviewSchema);

module.exports = { Publisher, Game, Review };