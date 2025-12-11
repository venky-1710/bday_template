import { useState } from 'react';
import { motion } from 'framer-motion';
import './CakeSection.css';

const CakeSection = () => {
    const [candlesBlown, setCandlesBlown] = useState(false);
    const [showWish, setShowWish] = useState(false);

    const handleBlowCandles = () => {
        setCandlesBlown(true);
        setTimeout(() => setShowWish(true), 500);
    };

    const resetCake = () => {
        setCandlesBlown(false);
        setShowWish(false);
    };

    return (
        <section className="cake-section" aria-label="Birthday cake">
            <motion.div
                className="cake-container"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2>Make a Wish!</h2>
                <span className="decorative-line"></span>
                <p className="cake-subtitle">Click the cake to blow out the candles</p>

                <div className="cake-wrapper">
                    {/* Cake */}
                    <motion.div
                        className="cake"
                        whileHover={{ scale: 1.02 }}
                        onClick={handleBlowCandles}
                        role="button"
                        aria-label="Click to blow out candles"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && handleBlowCandles()}
                    >
                        {/* Candles */}
                        <div className="candles">
                            {[1, 2, 3, 4, 5].map((candle) => (
                                <div key={candle} className="candle">
                                    <motion.div
                                        className="flame"
                                        animate={candlesBlown ? {
                                            scale: 0,
                                            opacity: 0
                                        } : {
                                            scale: [1, 1.2, 1],
                                            opacity: 1
                                        }}
                                        transition={candlesBlown ? { duration: 0.3 } : {
                                            repeat: Infinity,
                                            duration: 0.5
                                        }}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Cake layers */}
                        <div className="cake-top"></div>
                        <div className="cake-middle"></div>
                        <div className="cake-bottom"></div>
                        <div className="cake-plate"></div>
                    </motion.div>

                    {/* Wish Message */}
                    {showWish && (
                        <motion.div
                            className="wish-message"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 100 }}
                        >
                            <span className="wish-icon">✨</span>
                            <p>Your wish has been made!</p>
                            <span className="wish-icon">✨</span>
                        </motion.div>
                    )}

                    {candlesBlown && (
                        <motion.button
                            className="reset-btn"
                            onClick={resetCake}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                        >
                            Light candles again
                        </motion.button>
                    )}
                </div>
            </motion.div>
        </section>
    );
};

export default CakeSection;
