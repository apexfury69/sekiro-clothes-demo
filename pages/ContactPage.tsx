import React from 'react';
import Button from '../components/Button';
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

const ContactPage: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you shortly.');
    };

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
                <h1 className="text-4xl font-black uppercase tracking-tighter">Get in Touch</h1>
                <p className="mt-2 text-lg text-gray-400">Questions? Collaborations? We're here for it.</p>
                <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
            </div>

            <div className="max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium uppercase text-gray-400">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            required
                            className="mt-1 block w-full bg-brand-dark border-gray-600 focus:ring-brand-accent focus:border-brand-accent text-brand-light p-3"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium uppercase text-gray-400">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            required
                            className="mt-1 block w-full bg-brand-dark border-gray-600 focus:ring-brand-accent focus:border-brand-accent text-brand-light p-3"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium uppercase text-gray-400">Message</label>
                        <textarea
                            name="message"
                            id="message"
                            rows={6}
                            required
                            className="mt-1 block w-full bg-brand-dark border-gray-600 focus:ring-brand-accent focus:border-brand-accent text-brand-light p-3"
                        ></textarea>
                    </div>
                    <div>
                        <Button type="submit" fullWidth>
                            Send Message
                        </Button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
};

export default ContactPage;