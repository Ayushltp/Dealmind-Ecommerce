const request = require('supertest');
const app = require('../server');
const mongoose = require('mongoose');
const Product = require('../models/Product');

describe('Product Endpoints', () => {
    beforeAll(async () => {
        await Product.deleteMany({});
        await Product.create({
            name: 'Test Product',
            description: 'Test Desc',
            price: 100,
            minPrice: 80,
            category: 'Electronics'
        });
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    it('should fetch all products', async () => {
        const res = await request(app).get('/api/products');
        expect(res.statusCode).toEqual(200);
        expect(res.body.success).toBe(true);
        expect(res.body.data.products.length).toBeGreaterThan(0);
    });
});
