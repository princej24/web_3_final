const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  publisher: { type: mongoose.Schema.Types.ObjectId, ref: 'Publisher' },
  releaseDate: { type: Date },
  platforms: [String],
  genres: [String],
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Game', GameSchema);
