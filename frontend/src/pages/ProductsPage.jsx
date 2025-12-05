import { motion } from 'framer-motion';
import Navbar from '../components/NavBar';
import Footer from '../components/layout/Footer';
import ProductList from '../components/product/ProductList';

const ProductsPage = () => {
    return (
        <div className="min-h-screen bg-primary text-white font-sans flex flex-col">
            <Navbar />

            <div className="flex-grow pt-24 pb-20 px-6">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-4xl md:text-5xl font-futura font-bold mb-4">
                            Our <span className="text-accent">Products</span>
                        </h1>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Explore our curated collection of futuristic tech. Negotiate with our AI to get the best deal on select items.
                        </p>
                    </motion.div>

                    <ProductList />
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default ProductsPage;
