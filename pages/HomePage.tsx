import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { motion } from 'framer-motion';

const HomePage: React.FC = () => {
    const featuredProducts = PRODUCTS.slice(0, 4);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Hero Section */}
            <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542034529-7983577d3326?q=80&w=1200&auto=format&fit=crop')" }}>
                <div className="absolute inset-0 bg-black/60"></div>
                
                <img 
                    src="https://images.unsplash.com/photo-1618331835711-f3b137a26f30?q=80&w=1200&auto=format&fit=crop"
                    alt="Japanese calligraphy on fabric"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
                />

                <div className="relative z-10 h-full flex items-center justify-center text-center p-4">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-brand-light" style={{textShadow: '0 2px 10px rgba(0,0,0,0.7)'}}>Unleash Your Style</h1>
                        <p className="mt-4 text-lg md:text-xl text-brand-light/90 max-w-2xl mx-auto" style={{textShadow: '0 2px 10px rgba(0,0,0,0.7)'}}>Discover our latest collection of streetwear that blends futuristic aesthetics with timeless comfort.</p>
                        <div className="mt-8">
                            <Link to="/shop">
                                <Button>Shop Now</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold uppercase tracking-wider">Featured Products</h2>
                    <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </motion.div>
    );
};

export default HomePage;