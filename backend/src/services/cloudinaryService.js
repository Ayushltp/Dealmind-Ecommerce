const cloudinary = require('cloudinary').v2;
const logger = require('../utils/logger');

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

exports.uploadImage = async (filePath) => {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
        logger.warn('Cloudinary credentials missing. Using fallback image.');
        return null;
    }

    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder: 'dealmind_products'
        });
        return result.secure_url;
    } catch (error) {
        logger.error(`Cloudinary Upload Error: ${error.message}`);
        return null;
    }
};
