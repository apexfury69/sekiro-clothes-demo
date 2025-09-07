import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const WishlistPage: React.FC = () => {
    const { wishlist } = useWishlist();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="container mx-auto px-4 sm:px-6 lg:px-8 py-16"
        >
            <div className="text-center mb-12">
                <h1 className="text-4xl font-black uppercase tracking-tighter">Your Wishlist</h1>
                <p className="mt-2 text-lg text-gray-400">Your curated collection of must-have items.</p>
                <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
            </div>

            {wishlist.length > 0 ? (
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.1,
                            },
                        },
                    }}
                >
                    {wishlist.map(product => (
                         <motion.div
                            key={product.id}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 },
                            }}
                         >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <div className="text-center py-10">
                    <p className="text-gray-400 text-lg mb-6">Your wishlist is empty.</p>
                    <Link to="/shop">
                        <Button>Continue Shopping</Button>
                    </Link>
                </div>
            )}
        </motion.div>
    );
};

export default WishlistPage;
