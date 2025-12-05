const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function verifyPagination() {
    try {
        console.log("1. Fetching Page 1 (Limit 10)...");
        const res1 = await axios.get(`${API_URL}/products?page=1&limit=10`);
        console.log(`Page 1: Got ${res1.data.data.products.length} products. Total: ${res1.data.data.total}`);

        console.log("2. Fetching Page 2 (Limit 10)...");
        const res2 = await axios.get(`${API_URL}/products?page=2&limit=10`);
        console.log(`Page 2: Got ${res2.data.data.products.length} products.`);

        if (res1.data.data.products[0]._id !== res2.data.data.products[0]._id) {
            console.log("SUCCESS: Page 1 and Page 2 have different products.");
        } else {
            console.error("FAIL: Page 1 and Page 2 have same products!");
        }

    } catch (error) {
        console.error("Pagination Verification Failed:", error.message);
    }
}

verifyPagination();
