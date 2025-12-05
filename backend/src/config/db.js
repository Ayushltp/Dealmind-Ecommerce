const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
    const MAX_RETRIES = 5;
    let retries = 0;

    while (retries < MAX_RETRIES) {
        try {
            const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dealmind', {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            });
            logger.info(`MongoDB Connected: ${conn.connection.host}`);
            return;
        } catch (error) {
            retries++;
            logger.error(`MongoDB connection attempt ${retries} failed: ${error.message}`);
            if (retries === MAX_RETRIES) {
                logger.error('Max retries reached. Exiting...');
                process.exit(1);
            }
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
};

module.exports = connectDB;
