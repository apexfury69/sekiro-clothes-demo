import React from 'react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';
import { Heart } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useCart } from '../context/CartContext';
import Button from './Button';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const isProductInWishlist = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isProductInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // For simplicity, add to cart with first available size and color
    if (product.sizes.length > 0 && product.colors.length > 0) {
       addToCart(product, product.sizes[0], product.colors[0], 1);
    } else {
       addToast("Please select size and color on product page.", "info");
       // In a real app, you'd navigate to the product page or open a modal.
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-w-4 aspect-h-5 w-full overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

        <div className="absolute bottom-0 left-0 w-full p-4">
          <div className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">
             <Button onClick={handleAddToCart} fullWidth variant="secondary">Quick Add</Button>
          </div>
        </div>

      </Link>
        <button
            onClick={handleWishlistClick}
            className="absolute top-3 right-3 z-10 text-brand-light p-2 rounded-full bg-black/50 hover:bg-black/75 transition-colors"
            aria-label={isProductInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
            <Heart size={20} className={isProductInWishlist ? 'fill-red-500 text-red-500' : 'fill-transparent'} />
        </button>

      <div className="mt-2 text-left">
        <h3 className="text-sm font-semibold text-brand-light">{product.name}</h3>
        <p className="mt-1 text-sm font-bold text-brand-accent">${product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
