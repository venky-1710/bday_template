import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FunFactsSection.css';

const funFacts = [
    {
        icon: '🎂',
        fact: 'The tradition of birthday cakes dates back to ancient Greece, where round cakes honored the moon goddess Artemis.'
    },
    {
        icon: '🎈',
        fact: '"Happy Birthday to You" is the most recognized song in the English language, written in 1893!'
    },
    {
        icon: '🕯️',
        fact: 'Blowing out candles in one breath is believed to make your wish come true — a tradition from ancient times.'
    },
    {
        icon: '🎁',
        fact: 'The world\'s most expensive birthday party cost $27.2 million, hosted by the Sultan of Brunei.'
    },
    {
        icon: '📅',
        fact: 'The most common birthday in the world is September 9th, and the least common is February 29th!'
    },
    {
        icon: '🎉',
        fact: 'In some countries, the birthday person gives gifts to others instead of receiving them!'
    }
];

const FunFactsSection = () => {
    const [currentFact, setCurrentFact] = useState(0);

    const nextFact = () => {
        setCurrentFact((prev) => (prev + 1) % funFacts.length);
    };

    const prevFact = () => {
        setCurrentFact((prev) => (prev - 1 + funFacts.length) % funFacts.length);
    };

    return (
        <section className="funfacts-section" aria-labelledby="funfacts-heading">
            <motion.div
                className="funfacts-container"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 id="funfacts-heading">Did You Know?</h2>
                <span className="decorative-line"></span>

                <div className="fact-carousel">
                    <button
                        className="carousel-btn prev"
                        onClick={prevFact}
                        aria-label="Previous fact"
                    >
                        ←
                    </button>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentFact}
                            className="fact-card"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                        >
                            <span className="fact-icon">{funFacts[currentFact].icon}</span>
                            <p className="fact-text">{funFacts[currentFact].fact}</p>
                        </motion.div>
                    </AnimatePresence>

                    <button
                        className="carousel-btn next"
                        onClick={nextFact}
                        aria-label="Next fact"
                    >
                        →
                    </button>
                </div>

                <div className="fact-dots">
                    {funFacts.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === currentFact ? 'active' : ''}`}
                            onClick={() => setCurrentFact(index)}
                            aria-label={`Go to fact ${index + 1}`}
                        />
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default FunFactsSection;
