const { Publisher, Game, Review } = require('./models');

// Publisher CRUD
const publishers = {
  list: async (req, res, next) => {
    try { res.json(await Publisher.find()); } catch (err) { next(err); }
  },
  get: async (req, res, next) => {
    try { const pub = await Publisher.findById(req.params.id); if (!pub) return res.status(404).json({ error: 'Not found' }); res.json(pub); } catch (err) { next(err); }
  },
  create: async (req, res, next) => {
    try { res.status(201).json(await Publisher.create(req.body)); } catch (err) { next(err); }
  },
  update: async (req, res, next) => {
    try { const updated = await Publisher.findByIdAndUpdate(req.params.id, req.body, { new: true }); if (!updated) return res.status(404).json({ error: 'Not found' }); res.json(updated); } catch (err) { next(err); }
  },
  delete: async (req, res, next) => {
    try { const removed = await Publisher.findByIdAndDelete(req.params.id); if (!removed) return res.status(404).json({ error: 'Not found' }); res.json({ success: true }); } catch (err) { next(err); }
  },
};

// Game CRUD
const games = {
  list: async (req, res, next) => {
    try { res.json(await Game.find().populate('publisher')); } catch (err) { next(err); }
  },
  get: async (req, res, next) => {
    try { const game = await Game.findById(req.params.id).populate('publisher reviews'); if (!game) return res.status(404).json({ error: 'Not found' }); res.json(game); } catch (err) { next(err); }
  },
  create: async (req, res, next) => {
    try {
      if (req.body.publisher) {
        const pub = await Publisher.findById(req.body.publisher);
        if (!pub) return res.status(400).json({ error: 'Publisher does not exist' });
      }
      res.status(201).json(await Game.create(req.body));
    } catch (err) { next(err); }
  },
  update: async (req, res, next) => {
    try { const updated = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true }); if (!updated) return res.status(404).json({ error: 'Not found' }); res.json(updated); } catch (err) { next(err); }
  },
  delete: async (req, res, next) => {
    try { const removed = await Game.findByIdAndDelete(req.params.id); if (!removed) return res.status(404).json({ error: 'Not found' }); res.json({ success: true }); } catch (err) { next(err); }
  },
};

// Review CRUD
const reviews = {
  list: async (req, res, next) => {
    try { res.json(await Review.find().populate('game')); } catch (err) { next(err); }
  },
  get: async (req, res, next) => {
    try { const review = await Review.findById(req.params.id).populate('game'); if (!review) return res.status(404).json({ error: 'Not found' }); res.json(review); } catch (err) { next(err); }
  },
  create: async (req, res, next) => {
    try {
      const game = await Game.findById(req.body.game);
      if (!game) return res.status(400).json({ error: 'Game does not exist' });
      const created = await Review.create(req.body);
      game.reviews = game.reviews || [];
      game.reviews.push(created._id);
      await game.save();
      res.status(201).json(created);
    } catch (err) { next(err); }
  },
  update: async (req, res, next) => {
    try { const updated = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true }); if (!updated) return res.status(404).json({ error: 'Not found' }); res.json(updated); } catch (err) { next(err); }
  },
  delete: async (req, res, next) => {
    try {
      const removed = await Review.findByIdAndDelete(req.params.id);
      if (!removed) return res.status(404).json({ error: 'Not found' });
      await Game.findByIdAndUpdate(removed.game, { $pull: { reviews: removed._id } });
      res.json({ success: true });
    } catch (err) { next(err); }
  },
};

module.exports = { publishers, games, reviews };