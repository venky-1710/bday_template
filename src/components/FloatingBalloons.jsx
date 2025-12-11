import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './FloatingBalloons.css';

const balloonColors = [
    '#FF6B6B',  // Red
    '#4ECDC4',  // Teal
    '#FFE66D',  // Yellow
    '#95E1D3',  // Mint
    '#F38181',  // Coral
    '#AA96DA',  // Purple
    '#D4AF37',  // Gold
    '#FF69B4',  // Pink
];

const FloatingBalloons = () => {
    const [balloons, setBalloons] = useState([]);

    useEffect(() => {
        // Create initial balloons
        const initialBalloons = Array.from({ length: 12 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 5,
            duration: 15 + Math.random() * 10,
            size: 40 + Math.random() * 30,
            color: balloonColors[Math.floor(Math.random() * balloonColors.length)]
        }));
        setBalloons(initialBalloons);
    }, []);

    // Check for reduced motion preference
    const prefersReducedMotion = typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;

    if (prefersReducedMotion) {
        return null;
    }

    return (
        <div className="floating-balloons" aria-hidden="true">
            {balloons.map((balloon) => (
                <motion.div
                    key={balloon.id}
                    className="balloon"
                    style={{
                        left: `${balloon.left}%`,
                        width: balloon.size,
                        height: balloon.size * 1.2,
                        backgroundColor: balloon.color
                    }}
                    initial={{ y: '110vh', opacity: 0 }}
                    animate={{
                        y: '-20vh',
                        opacity: [0, 1, 1, 0],
                        x: [0, 20, -20, 10, 0]
                    }}
                    transition={{
                        duration: balloon.duration,
                        delay: balloon.delay,
                        repeat: Infinity,
                        ease: 'linear'
                    }}
                >
                    <div className="balloon-knot" style={{ backgroundColor: balloon.color }}></div>
                    <div className="balloon-string"></div>
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingBalloons;
