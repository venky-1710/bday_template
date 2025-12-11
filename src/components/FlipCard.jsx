import { useState } from 'react';
import { motion } from 'framer-motion';
import './FlipCard.css';

const FlipCard = ({
    title = 'A Special Wish',
    preview = 'Click to reveal',
    message = 'Wishing you all the happiness in the world!',
    icon = '🎂',
    index = 0
}) => {
    const [isFlipped, setIsFlipped] = useState(false);

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleFlip();
        }
    };

    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 50
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring',
                damping: 15,
                stiffness: 100,
                delay: index * 0.15
            }
        }
    };

    return (
        <motion.div
            className="flip-card-container"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
        >
            <div
                className={`flip-card ${isFlipped ? 'flipped' : ''}`}
                onClick={handleFlip}
                onKeyDown={handleKeyDown}
                tabIndex={0}
                role="button"
                aria-pressed={isFlipped}
                aria-label={`Birthday wish card: ${title}. ${isFlipped ? 'Press to show front' : 'Press to reveal message'}`}
            >
                {/* Front Face */}
                <div className="flip-card-face flip-card-front">
                    <span className="card-icon" aria-hidden="true">{icon}</span>
                    <h3 className="card-title">{title}</h3>
                    <p className="card-preview">{preview}</p>
                    <span className="flip-hint" aria-hidden="true">
                        Click to reveal ✨
                    </span>
                </div>

                {/* Back Face */}
                <div className="flip-card-face flip-card-back">
                    <div className="card-message-wrapper">
                        <span className="quote-mark" aria-hidden="true">"</span>
                        <p className="card-message">{message}</p>
                        <span className="quote-mark closing" aria-hidden="true">"</span>
                    </div>
                    <span className="flip-hint" aria-hidden="true">
                        Click to flip back
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export default FlipCard;
