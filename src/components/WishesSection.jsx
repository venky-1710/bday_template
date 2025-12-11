import { motion } from 'framer-motion';
import FlipCard from './FlipCard';
import './WishesSection.css';

const wishes = [
    {
        title: "Joy & Happiness",
        preview: "May your day be filled with...",
        message: "May your special day be filled with endless joy, laughter that echoes through the years, and moments so precious they become treasured memories forever.",
        icon: "🎉"
    },
    {
        title: "Dreams Come True",
        preview: "Wishing all your dreams...",
        message: "On this beautiful day, may all your dreams take flight, your hopes find their wings, and every wish you've held close to your heart find its way to you.",
        icon: "✨"
    },
    {
        title: "Love & Blessings",
        preview: "Surrounded by love...",
        message: "May you be surrounded by the warmth of those who love you, blessed with good health, prosperity, and the kind of happiness that lights up your soul.",
        icon: "💝"
    },
    {
        title: "New Adventures",
        preview: "A year of wonderful...",
        message: "Here's to a new year of wonderful adventures, exciting discoveries, beautiful friendships, and moments that take your breath away. The best is yet to come!",
        icon: "🌟"
    },
    {
        title: "Sweet Celebrations",
        preview: "May your celebration...",
        message: "May your celebration be as sweet as cake, as bright as candles, and as wonderful as you are. You deserve all the happiness this world has to offer.",
        icon: "🎂"
    },
    {
        title: "Endless Possibilities",
        preview: "May this year bring...",
        message: "May this year bring you endless possibilities, courage to chase your dreams, and the wisdom to appreciate every beautiful moment along the way.",
        icon: "🎁"
    }
];

const WishesSection = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const headerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' }
        }
    };

    return (
        <section
            className="wishes-section"
            aria-labelledby="wishes-heading"
        >
            <motion.div
                className="wishes-container"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
            >
                <motion.div
                    className="wishes-header"
                    variants={headerVariants}
                >
                    <h2 id="wishes-heading">Birthday Wishes</h2>
                    <span className="decorative-line"></span>
                    <p>Click each card to reveal a special message</p>
                </motion.div>

                <div className="wishes-grid" role="list">
                    {wishes.map((wish, index) => (
                        <div key={index} role="listitem">
                            <FlipCard
                                title={wish.title}
                                preview={wish.preview}
                                message={wish.message}
                                icon={wish.icon}
                                index={index}
                            />
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default WishesSection;
