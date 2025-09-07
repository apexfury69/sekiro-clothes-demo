import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { NAV_LINKS } from '../constants';
import { ShoppingCart, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AnimatePresence, motion } from 'framer-motion';

const Header: React.FC = () => {
    const { cartCount, toggleCart } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen]);

    const activeLinkStyle = {
        color: 'var(--tw-color-brand-accent)',
        textDecoration: 'underline',
        textUnderlineOffset: '8px'
    };

    return (
        <header className={`sticky top-0 z-30 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-sm border-b border-gray-800' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0">
                            <Logo />
                        </Link>
                        <nav className="hidden md:ml-10 md:block">
                            <ul className="flex items-baseline space-x-4">
                                {NAV_LINKS.map(link => (
                                    <li key={link.name}>
                                        <NavLink 
                                          to={link.path}
                                          style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                                          className="text-sm font-medium uppercase tracking-wider text-gray-300 transition-colors hover:text-brand-accent"
                                        >
                                            {link.name}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    <div className="flex items-center space-x-4">
                        <form onSubmit={handleSearchSubmit} className="hidden sm:block relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search..."
                                className="bg-transparent border border-gray-600 rounded-full py-1 pl-4 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all w-32 focus:w-48"
                            />
                            <button type="submit" className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-brand-accent">
                                <Search size={18} />
                            </button>
                        </form>
                         <Link to="/wishlist" className="p-2 text-gray-300 hover:text-brand-accent transition-colors">
                            <Heart size={24} />
                        </Link>
                        <button onClick={toggleCart} className="relative p-2 text-gray-300 hover:text-brand-accent transition-colors">
                            <ShoppingCart size={24} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-accent text-xs font-bold text-brand-dark">{cartCount}</span>
                            )}
                        </button>
                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-300 hover:text-brand-accent">
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
            {isMenuOpen && (
                <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-black border-t border-gray-800"
                >
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {NAV_LINKS.map(link => (
                             <NavLink 
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-brand-accent"
                             >
                                 {link.name}
                             </NavLink>
                        ))}
                        <div className="p-2">
                             <form onSubmit={handleSearchSubmit} className="relative">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search products..."
                                    className="bg-gray-800 border border-gray-600 rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent w-full"
                                />
                                <button type="submit" className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-brand-accent">
                                    <Search size={18} />
                                </button>
                            </form>
                        </div>
                    </div>
                </motion.div>
            )}
            </AnimatePresence>

        </header>
    );
};

export default Header;
