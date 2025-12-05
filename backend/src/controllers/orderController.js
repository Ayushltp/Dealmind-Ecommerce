const Order = require('../models/Order');

exports.createOrder = async (req, res, next) => {
    try {
        const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

        // Basic validation
        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: 'No items in order' });
        }

        const order = await Order.create({
            user: req.user ? req.user.id : null, // Optional user association
            items,
            totalAmount,
            shippingAddress,
            paymentMethod
        });

        res.status(201).json({
            success: true,
            data: order
        });
    } catch (error) {
        next(error);
    }
};

exports.getOrders = async (req, res, next) => {
    try {
        // If user is logged in, return their orders. For now, just return all for demo or empty.
        // In a real app, this would be protected.
        const orders = await Order.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        next(error);
    }
};
