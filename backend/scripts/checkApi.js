const http = require('http');

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/products',
    method: 'GET',
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            console.log('Response Keys:', Object.keys(json));
            if (json.products) console.log('Products count:', json.products.length);
            else if (Array.isArray(json)) console.log('Array length:', json.length);
            else console.log('Response sample:', JSON.stringify(json).substring(0, 200));
        } catch (e) {
            console.log('Response is not JSON:', data.substring(0, 100));
        }
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.end();
