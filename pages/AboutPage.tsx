import React from 'react';
import { motion } from 'framer-motion';

const AboutPage: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
            className="container mx-auto px-4 sm:px-6 lg:px-8 py-16"
        >
            <div className="text-center mb-12">
                <h1 className="text-4xl font-black uppercase tracking-tighter">About Sekiro</h1>
                <p className="mt-2 text-lg text-gray-400">Redefining Style. Unapologetically You.</p>
                <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
            </div>

            <div className="max-w-4xl mx-auto text-brand-light/80 leading-relaxed space-y-6 text-center">
                <p>
                    Sekiro was born from a vision to merge the raw energy of street culture with the sleek, forward-thinking aesthetics of cyberpunk. We believe clothing is more than just fabric; it's a statement, an extension of your identity. Our pieces are designed for the bold, the creators, and the innovators who aren't afraid to stand out.
                </p>
                <p>
                    We are obsessed with quality. From the initial concept to the final stitch, every garment is crafted with meticulous attention to detail. We use premium materials that are built to last, ensuring that your style endures. Our design philosophy is simple: create clothes that we want to wear ourselves.
                </p>
                <p>
                    Join us on our journey to redefine the future of fashion. Be bold. Be authentic. Be Sekiro.
                </p>
            </div>
             <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
                <div className="order-2 md:order-1">
                    <h2 className="text-3xl font-bold uppercase mb-4">Our Mission</h2>
                    <p className="text-brand-light/80 leading-relaxed">
                        To empower individuals to express their unique identity through high-quality, innovative streetwear. We are committed to pushing creative boundaries, embracing authenticity, and building a community that celebrates individuality.
                    </p>
                </div>
                <div className="order-1 md:order-2">
                    <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop" alt="Our Mission" className="w-full h-auto object-cover" />
                </div>
            </div>
        </motion.div>
    );
};

export default AboutPage;
