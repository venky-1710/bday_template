import { useState, useEffect } from 'react';
import Confetti from 'react-confetti';

const AnimatedConfetti = ({
    trigger = true,
    duration = 5000,
    numberOfPieces = 200
}) => {
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });
    const [isActive, setIsActive] = useState(trigger);
    const [pieces, setPieces] = useState(numberOfPieces);

    // Elegant color palette
    const colors = [
        '#D4AF37',  // Gold
        '#E6C547',  // Light Gold
        '#B8962F',  // Dark Gold
        '#F7E7CE',  // Champagne
        '#FDF5E6',  // Light Champagne
        '#1B2838',  // Navy (sparse)
    ];

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (trigger) {
            setIsActive(true);
            setPieces(numberOfPieces);

            // Gradually reduce confetti
            const fadeTimer = setTimeout(() => {
                setPieces(50);
            }, duration - 2000);

            // Stop confetti
            const stopTimer = setTimeout(() => {
                setPieces(0);
            }, duration);

            return () => {
                clearTimeout(fadeTimer);
                clearTimeout(stopTimer);
            };
        }
    }, [trigger, duration, numberOfPieces]);

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !isActive) {
        return null;
    }

    return (
        <Confetti
            width={windowSize.width}
            height={windowSize.height}
            numberOfPieces={pieces}
            colors={colors}
            recycle={pieces > 0}
            gravity={0.15}
            wind={0.01}
            opacity={0.9}
            tweenDuration={5000}
            confettiSource={{
                x: windowSize.width / 2,
                y: -20,
                w: windowSize.width,
                h: 0
            }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: 'var(--z-confetti)',
                pointerEvents: 'none'
            }}
            aria-hidden="true"
        />
    );
};

export default AnimatedConfetti;
