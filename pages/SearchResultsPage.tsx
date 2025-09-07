import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
// FIX: Import Transition type from framer-motion to correctly type the pageTransition object.
import { motion, Transition } from 'framer-motion';

const pageVariants = {
    initial: { opacity: 0 },
    in: { opacity: 1 },
    out: { opacity: 0 },
};

// FIX: Explicitly type pageTransition with the Transition type.
const pageTransition: Transition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5,
};

const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
        },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
};

const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const filteredProducts = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <div className="text-center mb-12">
        {query ? (
          <>
            <h1 className="text-4xl font-black uppercase tracking-tighter">
              Search Results for "{query}"
            </h1>
            <p className="mt-2 text-lg text-gray-400">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'} found.
            </p>
          </>
        ) : (
          <h1 className="text-4xl font-black uppercase tracking-tighter">
            Please enter a search term
          </h1>
        )}
        <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
      </div>

      {filteredProducts.length > 0 ? (
        <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {filteredProducts.map(product => (
            <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        query && <p className="text-center text-gray-400">No products found matching your search.</p>
      )}
    </motion.div>
  );
};

export default SearchResultsPage;