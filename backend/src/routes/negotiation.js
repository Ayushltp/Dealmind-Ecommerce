const express = require('express');
const { negotiatePrice } = require('../controllers/negotiationController');

const router = express.Router();

router.post('/', negotiatePrice);

module.exports = router;
