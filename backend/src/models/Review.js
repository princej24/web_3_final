const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true },
  reviewerName: { type: String, required: true },
  rating: { type: Number, required: true, min: 0, max: 10 },
  comment: { type: String },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Review', ReviewSchema);
