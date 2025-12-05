const mongoose = require('mongoose');
const Product = require('../models/Product');
const aiProvider = require('./aiProvider');

exports.processNegotiation = async ({ productId, userId, offerPrice, history = [] }) => {
    console.log(`[Negotiation] Processing for Product: ${productId}, User: ${userId}, Offer: ${offerPrice}`);

    // 1. Validate Product ID
    if (!mongoose.Types.ObjectId.isValid(productId)) {
        console.error(`[Negotiation] Invalid Product ID: ${productId}`);
        return {
            success: false,
            message: "Invalid Product ID"
        };
    }

    const product = await Product.findById(productId);

    if (!product) {
        console.error(`[Negotiation] Product not found: ${productId}`);
        return {
            success: false,
            message: "Product not found"
        };
    }

    // 2. Calculate Limits
    // Max discount = 30% of original price
    // Min allowed price = Price * 0.70
    // Ensure we don't go below the product's hard minPrice if set, otherwise use 30% rule.
    const maxDiscountedPrice = Math.floor(product.price * 0.70);
    const hardMinPrice = product.minPrice || 0;

    // The absolute floor is the higher of (Hard Min Price) and (30% off price)
    // Actually, the user rule says "MAXIMUM give 30% discount". So we can't go lower than 70% of price.
    // But if minPrice is higher than that, we must respect minPrice.
    const lowestAllowedPrice = Math.max(maxDiscountedPrice, hardMinPrice);

    const context = {
        product_name: product.name,
        original_price: product.price,
        min_price: lowestAllowedPrice,
        description: product.description,
        features: product.features || [] // Assuming features might exist
    };

    // 3. Generate AI Response
    // If offerPrice is provided, append it to the last user message in history or treat as current prompt
    let prompt = "";
    if (offerPrice) {
        prompt = `I offer $${offerPrice}.`;
    } else if (history.length > 0 && history[history.length - 1].role === 'user') {
        // If the last message was from user, use that.
        prompt = history[history.length - 1].text;
    } else {
        // Initial greeting or just starting
        prompt = "Hello, I want to buy this.";
    }

    const aiResponse = await aiProvider.generateResponse(prompt, context, history);

    if (!aiResponse) {
        return {
            success: false,
            message: "AI Service Unavailable",
            botMessage: "Sorry, I am having trouble connecting. Please try again."
        };
    }

    return {
        success: true,
        botMessage: aiResponse.reply,
        finalOffer: aiResponse.offer_amount,
        action: aiResponse.action,
        finalAction: aiResponse.final_action
    };
};
