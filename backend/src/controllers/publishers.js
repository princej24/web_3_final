const Publisher = require('../models/Publisher');

async function listPublishers(req, res, next) {
  try {
    const pubs = await Publisher.find();
    res.json(pubs);
  } catch (err) {
    next(err);
  }
}

async function getPublisher(req, res, next) {
  try {
    const pub = await Publisher.findById(req.params.id);
    if (!pub) return res.status(404).json({ error: 'Publisher not found' });
    res.json(pub);
  } catch (err) {
    next(err);
  }
}

async function createPublisher(req, res, next) {
  try {
    const created = await Publisher.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

async function updatePublisher(req, res, next) {
  try {
    const updated = await Publisher.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Publisher not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deletePublisher(req, res, next) {
  try {
    const removed = await Publisher.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Publisher not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { listPublishers, getPublisher, createPublisher, updatePublisher, deletePublisher };
