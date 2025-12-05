const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

const categories = ['Electronics', 'Fashion', 'Home', 'Books', 'Sports'];

const generateProducts = async (count) => {
    const products = [];

    for (let i = 1; i <= count; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const price = Math.floor(Math.random() * 1000) + 50;
        const minPrice = Math.floor(price * 0.7); // Ensure minPrice is consistent with 30% rule
        const name = `${category} Product ${i}`;

        // Generate reliable random images using Picsum
        const productImages = [
            `https://picsum.photos/seed/${i}-1/600/600`,
            `https://picsum.photos/seed/${i}-2/600/600`,
            `https://picsum.photos/seed/${i}-3/600/600`,
            `https://picsum.photos/seed/${i}-4/600/600`,
            `https://picsum.photos/seed/${i}-5/600/600`
        ];

        products.push({
            name,
            description: `Experience the ultimate in ${category.toLowerCase()} technology with the ${name}. Designed for those who demand excellence, this product combines cutting-edge innovation with timeless style. \n\nWhether you're a professional or an enthusiast, the ${name} delivers performance that exceeds expectations. Crafted from premium materials, it ensures durability and reliability for years to come. \n\nKey highlights include advanced processing power, ergonomic design for maximum comfort, and an intuitive interface that makes operation a breeze. Upgrade your lifestyle today with the ${name}.`,
            price,
            minPrice,
            category,
            stock: Math.floor(Math.random() * 100) + 1,
            image: productImages[0], // Fallback
            images: productImages,   // Main images array
            negotiationEnabled: true,
            specs: {
                "Material": "Premium Alloy",
                "Warranty": "2 Years",
                "Origin": "Imported",
                "Weight": `${Math.floor(Math.random() * 500) + 100}g`,
                "Dimensions": "10x20x5 cm"
            },
            features: [
                "High-performance engine",
                "Eco-friendly materials",
                "Wireless connectivity",
                "Smart integration",
                "24/7 Customer Support"
            ]
        });
    }
    return products;
};

const seedData = async () => {
    try {
        await connectDB();

        await Product.deleteMany();
        console.log('Products cleared...');

        const products = await generateProducts(50);
        await Product.insertMany(products);
        console.log('50 Products Imported!');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
