import Navbar from '../components/NavBar';
import Footer from '../components/layout/Footer';
import Cart from '../components/Cart';

const CartPage = () => {
    return (
        <div className="min-h-screen bg-primary text-white flex flex-col font-sans">
            <Navbar />

            <div className="flex-grow pt-28 pb-20 px-6">
                <Cart />
            </div>

            <Footer />
        </div>
    );
};

export default CartPage;
