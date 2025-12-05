const logger = require('./logger');

const memoryCache = new Map();

const set = async (key, value, ttlSeconds = 3600) => {
    try {
        memoryCache.set(key, {
            value,
            expiry: Date.now() + (ttlSeconds * 1000)
        });
        return true;
    } catch (error) {
        logger.error(`Cache Set Error: ${error.message}`);
        return false;
    }
};

const get = async (key) => {
    try {
        const item = memoryCache.get(key);
        if (!item) return null;

        if (Date.now() > item.expiry) {
            memoryCache.delete(key);
            return null;
        }
        return item.value;
    } catch (error) {
        logger.error(`Cache Get Error: ${error.message}`);
        return null;
    }
};

module.exports = { set, get };
