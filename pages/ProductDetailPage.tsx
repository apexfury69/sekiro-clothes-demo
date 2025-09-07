import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import Button from '../components/Button';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  
  const [selectedSize, setSelectedSize] = useState<string | null>(product?.sizes[0] || null);
  const [selectedColor, setSelectedColor] = useState<string | null>(product?.colors[0] || null);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-2xl">Product not found</h1>
      </div>
    );
  }
  
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (selectedSize && selectedColor) {
      addToCart(product, selectedSize, selectedColor, quantity);
    } else {
      // In a real app, provide better feedback
      alert('Please select a size and color.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div layoutId={`product-image-${product.id}`} className="aspect-w-4 aspect-h-5">
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </motion.div>
        
        <div>
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">{product.name}</h1>
          <p className="text-2xl font-bold text-brand-accent mt-2">${product.price.toFixed(2)}</p>
          <p className="mt-4 text-brand-light/80 leading-relaxed">{product.description}</p>
          
          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase text-gray-400">Color</h3>
            <div className="flex items-center space-x-2 mt-2">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 text-sm border-2 transition-colors ${selectedColor === color ? 'border-brand-accent text-brand-accent' : 'border-gray-600 text-gray-300'}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase text-gray-400">Size</h3>
            <div className="flex items-center space-x-2 mt-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 text-sm border-2 flex items-center justify-center transition-colors ${selectedSize === size ? 'border-brand-accent text-brand-accent' : 'border-gray-600 text-gray-300'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center space-x-4">
             <div className="flex items-center border border-gray-600">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-3">-</button>
                <span className="px-5">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-3">+</button>
             </div>
             <Button onClick={handleAddToCart} className="flex-1">Add to Cart</Button>
          </div>
        </div>
      </div>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
          <div className="mt-24">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold uppercase tracking-wider">You Might Also Like</h2>
                  <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {relatedProducts.map(relatedProduct => (
                      <ProductCard key={relatedProduct.id} product={relatedProduct} />
                  ))}
              </div>
          </div>
      )}

    </motion.div>
  );
};

export default ProductDetailPage;
