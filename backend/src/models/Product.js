const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true,
        maxlength: [100, 'Name can not be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [2000, 'Description can not be more than 2000 characters']
    },
    brand: {
        type: String,
        required: [true, 'Please add a brand name']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    strikePrice: {
        type: Number
    },
    discount: {
        type: Number
    },
    rating: {
        type: Number,
        default: 4.5
    },
    reviews: {
        type: Number,
        default: 0
    },
    minPrice: {
        type: Number,
        required: [true, 'Please add a minimum acceptable price'],
        select: false
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
        enum: ['Electronics', 'Fashion', 'Home', 'Books', 'Sports', 'Shoes', 'Gaming', 'Accessories', 'Other', 'electronics', 'fashion', 'home-living']
    },
    // Keep image field for DB compatibility but ignore it
    image: {
        type: String,
        default: 'https://via.placeholder.com/300'
    },
    images: {
        type: [String],
        required: true,
        default: []
    },
    sizes: {
        type: [String],
        default: []
    },
    colors: {
        type: [String],
        default: []
    },
    specs: {
        type: Map,
        of: String,
        default: {}
    },
    features: {
        type: [String],
        default: []
    },
    warranty: {
        type: String,
        default: '1 Year Warranty'
    },
    seller: {
        type: String,
        default: 'DealMind Retail'
    },
    returnPolicy: {
        type: String,
        default: '7 Days Replacement'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    negotiationEnabled: {
        type: Boolean,
        default: true
    },
    stock: {
        type: Number,
        default: 10
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

ProductSchema.index({ name: 'text', description: 'text' });
ProductSchema.index({ category: 1 });
ProductSchema.index({ price: 1 });

module.exports = mongoose.model('Product', ProductSchema);
