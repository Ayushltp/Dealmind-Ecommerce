const express = require('express');
const authRoutes = require('./auth');
const productRoutes = require('./products');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/negotiation', require('./negotiation'));
router.use('/orders', require('./orders'));

module.exports = router;
