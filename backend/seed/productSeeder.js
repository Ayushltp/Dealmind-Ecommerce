const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../src/models/Product');
const connectDB = require('../src/config/db');

dotenv.config();

const fs = require('fs');
const path = require('path');
const fullData = require('../data/full_data.json');
const products = fullData.products;

const seedProducts = async () => {
    try {
        await connectDB();

        await Product.deleteMany();
        console.log('Data Destroyed...');

        console.log(`Attempting to seed ${products.length} products...`);
        const createdProducts = await Product.create(products);
        console.log(`Data Imported. Created count: ${createdProducts.length}`);

        const count = await Product.countDocuments();
        console.log(`Verification - Total in DB: ${count}`);

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedProducts();
