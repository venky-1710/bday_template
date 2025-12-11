import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lottie from 'lottie-react';
import AnimatedConfetti from './AnimatedConfetti';
import './ParallaxHero.css';

// Lottie animation URL - Celebration balloons
const BALLOONS_LOTTIE = 'https://assets2.lottiefiles.com/packages/lf20_u4yrau.json';

const ParallaxHero = ({ recipientName = 'Dear Friend' }) => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start']
    });

    // Parallax transforms for different layers
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 250]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

    // Text animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const letterVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100
            }
        }
    };

    const titleText = 'Happy Birthday';

    return (
        <section
            ref={heroRef}
            className="parallax-hero"
            role="banner"
            aria-label="Birthday greeting hero section"
        >
            <AnimatedConfetti />

            {/* Background Layers - Parallax */}
            <motion.div
                className="parallax-layer layer-1"
                style={{ y: y1, scale }}
                aria-hidden="true"
            >
                <div className="decorative-circle circle-1"></div>
                <div className="decorative-circle circle-2"></div>
            </motion.div>

            <motion.div
                className="parallax-layer layer-2"
                style={{ y: y2 }}
                aria-hidden="true"
            >
                <div className="decorative-star star-1">✦</div>
                <div className="decorative-star star-2">✦</div>
                <div className="decorative-star star-3">✧</div>
                <div className="decorative-star star-4">✧</div>
            </motion.div>

            <motion.div
                className="parallax-layer layer-3"
                style={{ y: y3 }}
                aria-hidden="true"
            >
                <div className="lottie-container">
                    <Lottie
                        animationData={null}
                        path={BALLOONS_LOTTIE}
                        loop={true}
                        autoplay={true}
                        style={{ width: '100%', height: '100%' }}
                    />
                </div>
            </motion.div>

            {/* Main Content */}
            <motion.div
                className="hero-content"
                style={{ opacity }}
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.span
                    className="hero-subtitle"
                    variants={letterVariants}
                >
                    Wishing you a magical day
                </motion.span>

                <h1 className="hero-title" aria-label={titleText}>
                    {titleText.split('').map((char, index) => (
                        <motion.span
                            key={index}
                            variants={letterVariants}
                            className={char === ' ' ? 'space' : ''}
                        >
                            {char}
                        </motion.span>
                    ))}
                </h1>

                <motion.div
                    className="hero-recipient"
                    variants={letterVariants}
                >
                    <span className="decorative-line"></span>
                    <h2>{recipientName}</h2>
                    <span className="decorative-line"></span>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator - Outside hero-content for proper positioning */}
            <motion.div
                className="hero-scroll-indicator"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                >
                    <span className="scroll-text">Scroll for wishes</span>
                    <span className="scroll-arrow" aria-hidden="true">↓</span>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default ParallaxHero;
