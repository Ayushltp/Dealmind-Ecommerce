const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function verify() {
    try {
        console.log("1. Fetching Products...");
        const productsRes = await axios.get(`${API_URL}/products`);
        const products = productsRes.data.data;

        if (!products || products.length === 0) {
            console.error("No products found!");
            return;
        }

        const product = products[0];
        console.log(`Selected Product: ${product.name} (${product._id})`);

        console.log("\n2. Starting Negotiation (Initial)...");
        const initRes = await axios.post(`${API_URL}/negotiation`, {
            productId: product._id,
            history: []
        });
        console.log("Bot Response:", initRes.data.botMessage);

        console.log("\n3. Sending Lowball Offer...");
        const history1 = [
            { role: 'bot', text: initRes.data.botMessage },
            { role: 'user', text: "I want to pay $10." }
        ];
        const lowballRes = await axios.post(`${API_URL}/negotiation`, {
            productId: product._id,
            history: history1,
            offerPrice: 10
        });
        console.log("Bot Response:", lowballRes.data.botMessage);
        console.log("Offer Amount:", lowballRes.data.finalOffer);

        console.log("\n4. Sending Reasonable Offer...");
        // Assuming price is higher, let's try 20% off
        const reasonablePrice = Math.floor(product.price * 0.8);
        const history2 = [
            ...history1,
            { role: 'bot', text: lowballRes.data.botMessage },
            { role: 'user', text: `Okay, how about $${reasonablePrice}?` }
        ];
        const reasonableRes = await axios.post(`${API_URL}/negotiation`, {
            productId: product._id,
            history: history2,
            offerPrice: reasonablePrice
        });
        console.log("Bot Response:", reasonableRes.data.botMessage);
        console.log("Final Action:", reasonableRes.data.finalAction);

    } catch (error) {
        console.error("Verification Failed:", error.response ? error.response.data : error.message);
    }
}

verify();
