import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import './QuoteWidget.css';

const quotes = [
    { text: "Consistency is what transforms average into excellence.", author: "Unknown" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
    { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
    { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
];

const QuoteWidget = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % quotes.length);
        }, 6000); // Change every 6 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="quote-container">
            <Quote size={24} className="quote-icon" />
            <div className="quote-content">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                        className="quote-text-wrapper"
                    >
                        <p className="quote-text">"{quotes[index].text}"</p>
                        <span className="quote-author">— {quotes[index].author}</span>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default QuoteWidget;
