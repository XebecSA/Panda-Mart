const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const algoCtrl = require('../controllers/algorithmController');

router.get('/list', protect, adminOnly, algoCtrl.listAlgorithms);
router.get('/run/:name', protect, adminOnly, algoCtrl.runAlgorithm);

module.exports = router;
