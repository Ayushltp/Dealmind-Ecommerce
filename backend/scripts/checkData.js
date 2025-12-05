const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../src/models/Product');
const connectDB = require('../src/config/db');

dotenv.config();

const checkData = async () => {
    try {
        await connectDB();

        const count = await Product.countDocuments();
        console.log(`Total Products in DB: ${count}`);

        if (count > 0) {
            const sample = await Product.findOne();
            console.log('Sample Product:', JSON.stringify(sample, null, 2));
        }

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkData();
