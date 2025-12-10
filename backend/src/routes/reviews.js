const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reviews');

router.get('/', ctrl.listReviews);
router.get('/:id', ctrl.getReview);
router.post('/', ctrl.createReview);
router.put('/:id', ctrl.updateReview);
router.delete('/:id', ctrl.deleteReview);

module.exports = router;
