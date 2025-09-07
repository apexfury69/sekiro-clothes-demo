import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const collections = [
    {
        name: 'Cyberware Series',
        description: 'Futuristic designs inspired by the digital age.',
        imageUrl: 'https://images.unsplash.com/photo-1551232864-3f0890e58e3b?q=80&w=800&auto=format&fit=crop',
    },
    {
        name: 'Monochrome Essentials',
        description: 'Timeless pieces in black, white, and grey.',
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    },
    {
        name: 'Glitch Art',
        description: 'Bold graphics with a distorted aesthetic.',
        imageUrl: 'https://images.unsplash.com/photo-1503341338985-c0477be52513?q=80&w=800&auto=format&fit=crop',
    },
];

const CollectionsPage: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
            className="container mx-auto px-4 sm:px-6 lg:px-8 py-16"
        >
            <div className="text-center mb-12">
                <h1 className="text-4xl font-black uppercase tracking-tighter">Our Collections</h1>
                <p className="mt-2 text-lg text-gray-400">Curated styles for every aesthetic.</p>
                <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {collections.map((collection, index) => (
                    <Link to="/shop" key={index} className="group relative block overflow-hidden">
                         <div className="aspect-w-4 aspect-h-5">
                            <img
                                src={collection.imageUrl}
                                alt={collection.name}
                                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                            />
                        </div>
                        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/60 to-transparent">
                            <h2 className="text-2xl font-bold text-brand-light">{collection.name}</h2>
                            <p className="mt-1 text-md text-gray-300">{collection.description}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </motion.div>
    );
};

export default CollectionsPage;
