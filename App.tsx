import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CollectionsPage from './pages/CollectionsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import SearchResultsPage from './pages/SearchResultsPage';
import WishlistPage from './pages/WishlistPage';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import Cart from './components/Cart';
import { AnimatePresence } from 'framer-motion';
import ToastContainer from './components/ToastContainer';

// Helper component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const location = useLocation();

  return (
    <ToastProvider>
      <WishlistProvider>
        <CartProvider>
            <div className="bg-brand-dark text-brand-light min-h-screen font-sans">
              <ScrollToTop />
              <Header />
              <Cart />
              <main className="pt-20"> {/* Add padding top to avoid content being hidden by sticky header */}
                <AnimatePresence mode="wait">
                  <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/shop" element={<ShopPage />} />
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                    <Route path="/collections" element={<CollectionsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/search" element={<SearchResultsPage />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                  </Routes>
                </AnimatePresence>
              </main>
              <Footer />
              <ToastContainer />
            </div>
        </CartProvider>
      </WishlistProvider>
    </ToastProvider>
  );
}

export default App;
