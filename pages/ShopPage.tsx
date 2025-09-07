import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { motion } from 'framer-motion';

const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

const ShopPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black uppercase tracking-tighter">Shop</h1>
        <p className="mt-2 text-lg text-gray-400">Explore our curated collection of streetwear.</p>
        <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
      </div>

      <div className="flex justify-center space-x-2 sm:space-x-4 mb-12 flex-wrap">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors duration-300 mb-2 ${
              activeCategory === category
                ? 'bg-brand-accent text-brand-dark'
                : 'bg-transparent border border-gray-600 text-gray-300 hover:bg-gray-800'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div
        layout
        variants={gridVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"
      >
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default ShopPage;
