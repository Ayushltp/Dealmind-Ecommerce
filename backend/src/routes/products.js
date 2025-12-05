const express = require('express');
const { getProducts, getProduct, negotiate } = require('../controllers/productsController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.get('/related/:category/:id', require('../controllers/productsController').getRelatedProducts);
router.post('/:id/negotiate', protect, negotiate);

module.exports = router;
