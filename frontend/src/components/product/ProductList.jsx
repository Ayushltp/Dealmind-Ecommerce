import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import ProductCard from './ProductCard';
import Button from '../ui/Button';
import api from '../../api/axiosInstance';
import NegotiationModal from './NegotiationModal';

import categoriesData from '../../data/categories.json';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const fetchProducts = async (pageNum, isNewSearch = false) => {
        setLoading(true);
        try {
            const res = await api.get(`/products?page=${pageNum}&limit=12&search=${search}&category=${category}`);
            console.log('ProductList API Response:', res.data);

            const newProducts = res.data?.data?.products || [];
            const totalCount = res.data?.data?.total || 0;

            if (isNewSearch) {
                setProducts(newProducts);
            } else {
                setProducts(prev => [...prev, ...newProducts]);
            }

            if (isNewSearch) {
                setHasMore(newProducts.length < totalCount);
            } else {
                setHasMore((products.length + newProducts.length) < totalCount);
            }
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setPage(1);
        const debounce = setTimeout(() => fetchProducts(1, true), 500);
        return () => clearTimeout(debounce);
    }, [search, category]);

    const handleLoadMore = () => {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchProducts(nextPage, false);
    };

    return (
        <div>
            {/* Filters */}
            <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between bg-secondary/20 p-4 rounded-xl border border-glass-border">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-2 bg-primary/50 border border-glass-border rounded-lg focus:outline-none focus:border-accent text-white placeholder-gray-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Filter size={20} className="text-gray-400" />
                    <select
                        className="w-full sm:w-48 p-2 bg-primary/50 border border-glass-border rounded-lg focus:outline-none focus:border-accent text-white"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {categoriesData.map((cat) => (
                            <option key={cat.categoryId} value={cat.categoryId}>
                                {cat.categoryName}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Product Grid */}
            {products.length === 0 && !loading ? (
                <div className="text-center py-20 text-gray-500">
                    <p className="mb-4">No products found. Try adjusting your search.</p>
                    <Button onClick={() => fetchProducts(1, true)} variant="primary">
                        Refresh Products
                    </Button>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                onNegotiate={() => setSelectedProduct(product)}
                            />
                        ))}
                    </div>

                    {/* Load More */}
                    {hasMore && (
                        <div className="mt-16 text-center">
                            <Button
                                variant="secondary"
                                onClick={handleLoadMore}
                                disabled={loading}
                            >
                                {loading ? 'Loading...' : 'Load More'}
                            </Button>
                        </div>
                    )}
                </>
            )}

            {selectedProduct && (
                <NegotiationChatModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </div>
    );
};

export default ProductList;
