import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CartPage from './pages/CartPage';
import Navbar from './components/NavBar';
import Footer from './components/layout/Footer';
import Contact from './components/Contact';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-primary text-accent">Loading...</div>;

    if (!user) {
        return <Navigate to="/login" />;
    }

    return children;
};

const ContactPage = () => (
    <div className="min-h-screen bg-primary text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-grow pt-20">
            <Contact />
        </div>
        <Footer />
    </div>
);

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <Router>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/products" element={<ProductsPage />} />
                        <Route path="/product/:id" element={<ProductDetailsPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<SignupPage />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="/contact" element={<ContactPage />} />

                        {/* Placeholders for other routes */}
                        <Route path="/about" element={<div className="min-h-screen bg-primary text-white pt-24 px-6 text-center"><h1 className="text-3xl">About Us</h1></div>} />

                        {/* Example Protected Route */}
                        <Route path="/profile" element={
                            <ProtectedRoute>
                                <div className="min-h-screen bg-primary text-white pt-24 px-6">
                                    <h1 className="text-3xl font-bold">User Profile</h1>
                                    <p>This is a protected route.</p>
                                </div>
                            </ProtectedRoute>
                        } />

                        {/* Catch all */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </Router>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
