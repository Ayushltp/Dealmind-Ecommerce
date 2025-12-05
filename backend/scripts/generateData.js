const fs = require('fs');
const path = require('path');

const categoriesData = [
    {
        categoryName: "Electronics",
        categoryId: "electronics",
        bannerImage: "https://images.unsplash.com/photo-1498049381960-a0d918c757f4?w=1200&q=80",
        description: "Cutting-edge gadgets and devices for your digital life.",
        subcategories: ['Smartphones', 'Laptops', 'Headphones', 'Smartwatches', 'Cameras'],
        brands: ['TechBolt', 'ElectroMax', 'SonicWave', 'GigaTech', 'PixelPro', 'CyberCore'],
        images: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
            'https://images.unsplash.com/photo-1598327105666-5b89351aff70?w=800&q=80',
            'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=80',
            'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&q=80',
            'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',
            'https://images.unsplash.com/photo-1572569028738-411a1971d6c9?w=800&q=80',
            'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=80',
            'https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?w=800&q=80',
            'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80',
            'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80',
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
            'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
            'https://images.unsplash.com/photo-1531297461136-82af022f0b79?w=800&q=80',
            'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80'
        ]
    },
    {
        categoryName: "Fashion",
        categoryId: "fashion",
        bannerImage: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80",
        description: "Trendy apparel and accessories to express your unique style.",
        subcategories: ['Men Shoes', 'Women Dresses', 'Jackets', 'T-Shirts', 'Jeans'],
        brands: ['UrbanFit', 'StrideX', 'Velocity', 'TrekMaster', 'SoleMate', 'VogueStyle', 'DenimCo'],
        images: [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
            'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
            'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
            'https://images.unsplash.com/photo-1529139574466-a302d2d3f524?w=800&q=80',
            'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80',
            'https://images.unsplash.com/photo-1551028919-ac76c9085918?w=800&q=80',
            'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
            'https://images.unsplash.com/photo-1542272617-08f086302542?w=800&q=80',
            'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
            'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80'
        ]
    },
    {
        categoryName: "Home & Living",
        categoryId: "home-living",
        bannerImage: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200&q=80",
        description: "Elegant furniture and decor to transform your living space.",
        subcategories: ['Furniture', 'Decor', 'Lighting', 'Kitchenware', 'Bedding'],
        brands: ['HomeZen', 'ComfortLiving', 'DecorDreams', 'LuxeHome', 'CozyNest'],
        images: [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
            'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
            'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80',
            'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80',
            'https://images.unsplash.com/photo-1505693416388-b0346efee539?w=800&q=80',
            'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80',
            'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80',
            'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&q=80'
        ]
    }
];

const adjectives = ['Premium', 'Ultra', 'Pro', 'Max', 'Elite', 'Sleek', 'Modern', 'Classic', 'Durable', 'Lightweight', 'Wireless', 'Smart', 'Cozy', 'Elegant', 'Stylish'];

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateProducts() {
    const products = [];
    const usedNames = new Set();

    categoriesData.forEach(cat => {
        const count = getRandomInt(15, 20);
        for (let i = 0; i < count; i++) {
            const subcategory = getRandomElement(cat.subcategories);
            const brand = getRandomElement(cat.brands);
            const adj = getRandomElement(adjectives);
            const name = `${brand} ${adj} ${subcategory} ${getRandomInt(100, 999)}`;

            if (usedNames.has(name)) continue;
            usedNames.add(name);

            const price = getRandomInt(1000, 50000);
            const discountPercentage = getRandomInt(5, 40);
            const discountPrice = Math.floor(price * (1 - discountPercentage / 100));

            // Pick 2-3 random images from the category pool
            const productImages = [...cat.images].sort(() => 0.5 - Math.random()).slice(0, getRandomInt(2, 3));

            const product = {
                name: name,
                category: cat.categoryId,
                description: `Experience the best with ${name}. Designed for performance and style, this ${subcategory.toLowerCase()} features top-tier specifications and a durable build. Perfect for everyday use.`,
                brand: brand,
                price: price, // MRP
                discountPrice: discountPrice, // Selling Price
                images: productImages,
                ratings: parseFloat((Math.random() * (5.0 - 3.0) + 3.0).toFixed(1)),
                stock: getRandomInt(10, 100),
                tags: [subcategory, brand, adj, 'Trending', 'Best Seller', cat.categoryName],
                sizes: [],
                colors: ['Black', 'White', 'Blue', 'Red', 'Green', 'Grey'].sort(() => 0.5 - Math.random()).slice(0, getRandomInt(1, 4)),

                // Schema compatibility
                strikePrice: price,
                discount: discountPercentage,
                minPrice: Math.floor(discountPrice * 0.8),
                features: [`High quality ${subcategory}`, `Premium ${brand} design`, '1 Year Warranty', 'Free Shipping'],
                reviews: getRandomInt(10, 500)
            };

            if (cat.categoryId === 'fashion') {
                product.sizes = ['S', 'M', 'L', 'XL', 'XXL'];
            } else if (cat.categoryId === 'electronics') {
                product.specs = {
                    'Battery': 'Long lasting',
                    'Connectivity': 'Wireless/Wired',
                    'Warranty': '1 Year',
                    'Model': `Model-${getRandomInt(1000, 9999)}`
                };
            }

            // Override price to be the selling price for schema consistency if needed, 
            // but keeping user requested format primarily.
            // User requested: price, discountPrice.
            // Schema uses: price (selling), strikePrice (MRP).
            // So we map: price -> discountPrice, strikePrice -> price.
            product.price = discountPrice;

            products.push(product);
        }
    });

    return products;
}

const generatedProducts = generateProducts();
const categories = categoriesData.map(c => ({
    categoryName: c.categoryName,
    categoryId: c.categoryId,
    bannerImage: c.bannerImage,
    description: c.description
}));

const fullData = {
    categories: categories,
    products: generatedProducts
};

const outputPath = path.join(__dirname, '../data/full_data.json');
fs.writeFileSync(outputPath, JSON.stringify(fullData, null, 2));

console.log(`Successfully generated ${categories.length} categories and ${generatedProducts.length} products at ${outputPath}`);
