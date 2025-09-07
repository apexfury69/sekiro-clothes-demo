import React from 'react';
import Logo from './Logo';
import { Link } from 'react-router-dom';

const SocialIcon: React.FC<{ href: string, path: string }> = ({ href, path }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-accent transition-colors">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d={path} />
        </svg>
    </a>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-black border-t border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="mb-6 md:mb-0 col-span-1 md:col-span-2">
                        <Logo />
                        <p className="mt-4 text-gray-400 max-w-xs">Redefining style for the new generation. Bold, authentic, and unapologetically you.</p>
                    </div>
                    
                    <div>
                        <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Navigate</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/shop" className="text-base text-gray-400 hover:text-brand-accent">Shop</Link></li>
                            <li><Link to="/collections" className="text-base text-gray-400 hover:text-brand-accent">Collections</Link></li>
                            <li><Link to="/about" className="text-base text-gray-400 hover:text-brand-accent">About</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Support</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/contact" className="text-base text-gray-400 hover:text-brand-accent">Contact Us</Link></li>
                            <li><Link to="/faq" className="text-base text-gray-400 hover:text-brand-accent">FAQs</Link></li>
                            <li><Link to="/returns" className="text-base text-gray-400 hover:text-brand-accent">Returns</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between">
                    <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Sekiro Clothings. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 sm:mt-0">
                        <SocialIcon href="https://twitter.com" path="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16.02 6.13,17.26 8.12,17.29C6.67,18.45 4.81,19.12 2.83,19.12C2.47,19.12 2.12,19.1 1.77,19.05C3.78,20.29 6.12,21 8.7,21C16,21 20.13,14.65 20.13,9.05C20.13,8.87 20.13,8.7 20.12,8.52C20.91,7.92 21.75,7.01 22.46,6Z" />
                        <SocialIcon href="https://instagram.com" path="M12,2.163c3.204,0,3.584,0.012,4.85,0.07c3.252,0.148,4.771,1.691,4.919,4.919c0.058,1.265,0.07,1.646,0.07,4.85s-0.012,3.584-0.07,4.85c-0.148,3.227-1.669,4.771-4.919,4.919c-1.266,0.058-1.646,0.07-4.85,0.07s-3.584-0.012-4.85-0.07c-3.252-0.148-4.771-1.691-4.919-4.919c-0.058-1.265-0.07-1.646-0.07-4.85s0.012-3.584,0.07-4.85C2.47,3.93,3.99,2.41,7.15,2.263C8.416,2.175,8.796,2.163,12,2.163 M12,0C8.74,0,8.333,0.015,7.053,0.072C2.695,0.272,0.273,2.69,0.073,7.052C0.015,8.333,0,8.74,0,12s0.015,3.667,0.072,4.947c0.2,4.358,2.618,6.78,6.98,6.98c1.287,0.057,1.694,0.072,4.947,0.072s3.667-0.015,4.947-0.072c4.354-0.2,6.782-2.618,6.979-6.98c0.057-1.287,0.072-1.694,0.072-4.947s-0.015-3.667-0.072-4.947C21.727,2.69,19.305,0.274,14.947,0.073C13.667,0.015,13.26,0,12,0L12,0Z M12,5.838c-3.403,0-6.162,2.759-6.162,6.162s2.759,6.162,6.162,6.162s6.162-2.759,6.162-6.162S15.403,5.838,12,5.838z M12,16.225c-2.328,0-4.225-1.897-4.225-4.225s1.897-4.225,4.225-4.225s4.225,1.897,4.225,4.225S14.328,16.225,12,16.225z M18.168,4.821c-0.781,0-1.414,0.634-1.414,1.414s0.633,1.414,1.414,1.414s1.414-0.634,1.414-1.414S18.949,4.821,18.168,4.821z" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;