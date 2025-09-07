
import React from 'react';
import { useCart } from '../context/CartContext';
import Button from './Button';

const CartItemRow: React.FC<{ item: import('../types').CartItem }> = ({ item }) => {
    const { removeFromCart, updateQuantity } = useCart();

    return (
        <div className="flex items-center space-x-4 py-4">
            <img src={item.imageUrl} alt={item.name} className="w-20 h-24 object-cover" />
            <div className="flex-1">
                <h3 className="font-bold text-sm">{item.name}</h3>
                <p className="text-xs text-gray-400">{item.selectedSize} / {item.selectedColor}</p>
                <p className="text-sm font-semibold text-brand-accent mt-1">${item.price.toFixed(2)}</p>
                <div className="flex items-center mt-2">
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)} className="px-2 py-1 border border-gray-700">-</button>
                    <span className="px-3">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="px-2 py-1 border border-gray-700">+</button>
                </div>
            </div>
            <button onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)} className="text-gray-500 hover:text-red-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
}

const Cart: React.FC = () => {
    const { isCartOpen, toggleCart, cart, totalPrice, cartCount } = useCart();

    return (
        <>
            <div 
                className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={toggleCart}
            ></div>
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-brand-dark z-50 shadow-2xl transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between p-6 border-b border-gray-800">
                        <h2 className="text-xl font-bold uppercase tracking-wider">Your Cart ({cartCount})</h2>
                        <button onClick={toggleCart} className="p-2 text-gray-400 hover:text-brand-light">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-6">
                        {cart.length === 0 ? (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-gray-400">Your cart is empty.</p>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-800">
                                {cart.map(item => (
                                    <CartItemRow key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} item={item} />
                                ))}
                            </div>
                        )}
                    </div>

                    {cart.length > 0 && (
                        <div className="p-6 border-t border-gray-800">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg font-semibold">Subtotal</span>
                                <span className="text-lg font-bold text-brand-accent">${totalPrice.toFixed(2)}</span>
                            </div>
                            <Button fullWidth>Checkout</Button>
                            <p className="text-xs text-center text-gray-500 mt-2">Shipping & taxes calculated at checkout.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Cart;
