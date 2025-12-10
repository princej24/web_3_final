const mongoose = require('mongoose');

const PublisherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String },
  foundedYear: { type: Number },
});

module.exports = mongoose.model('Publisher', PublisherSchema);
