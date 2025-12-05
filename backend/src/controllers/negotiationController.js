const negotiationService = require('../services/negotiationService');

exports.negotiatePrice = async (req, res, next) => {
    try {
        const { productId, offerPrice, history } = req.body;

        // If user is logged in, we could use req.user.id, but for now optional
        const userId = req.user ? req.user.id : 'guest';

        const result = await negotiationService.processNegotiation({
            productId,
            userId,
            offerPrice,
            history
        });

        if (!result.success) {
            return res.status(400).json(result);
        }

        res.status(200).json(result);
    } catch (error) {
        console.error("Negotiation Controller Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
