const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/publishers');

router.get('/', ctrl.listPublishers);
router.get('/:id', ctrl.getPublisher);
router.post('/', ctrl.createPublisher);
router.put('/:id', ctrl.updatePublisher);
router.delete('/:id', ctrl.deletePublisher);

module.exports = router;
