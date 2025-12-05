const Product = require('../models/Product');
const negotiationService = require('../services/negotiationService');
const logger = require('../utils/logger');

const DEFAULT_IMAGES = [
    "https://source.unsplash.com/600x600/?product",
    "https://source.unsplash.com/600x600/?shopping",
    "https://source.unsplash.com/600x600/?store",
    "https://source.unsplash.com/600x600/?ecommerce"
];

exports.getProducts = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const startIndex = (page - 1) * limit;

        const query = { isActive: true };
        if (req.query.category) {
            query.category = req.query.category;
        }
        if (req.query.search) {
            query.$text = { $search: req.query.search };
        }

        const total = await Product.countDocuments(query);
        const products = await Product.find(query)
            .skip(startIndex)
            .limit(limit)
            .sort({ createdAt: -1 });

        // Ensure images array is populated with defaults if missing
        const productsWithImages = products.map(product => {
            const productObj = product.toObject();

            if (!productObj.images || productObj.images.length === 0) {
                productObj.images = DEFAULT_IMAGES;
            }

            return productObj;
        });

        res.status(200).json({
            success: true,
            data: {
                page,
                limit,
                total,
                products: productsWithImages
            },
            message: 'Products retrieved successfully'
        });
    } catch (error) {
        next(error);
    }
};

exports.getProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        const productObj = product.toObject();

        if (!productObj.images || productObj.images.length === 0) {
            productObj.images = DEFAULT_IMAGES;
        }

        res.status(200).json({
            success: true,
            data: productObj
        });
    } catch (error) {
        next(error);
    }
};

exports.getRelatedProducts = async (req, res, next) => {
    try {
        const { category, id } = req.params;

        const products = await Product.find({
            category: category,
            _id: { $ne: id }, // Exclude current product
            isActive: true
        })
            .limit(4);

        res.status(200).json({
            success: true,
            data: products
        });
    } catch (error) {
        next(error);
    }
};

exports.negotiate = async (req, res, next) => {
    try {
        const { offer, message } = req.body;
        const productId = req.params.id;
        const userId = req.user.id;

        const result = await negotiationService.processNegotiation({
            productId,
            userId,
            userOffer: offer,
            message
        });

        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
};
