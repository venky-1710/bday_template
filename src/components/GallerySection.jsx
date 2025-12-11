import { motion } from 'framer-motion';
import './GallerySection.css';

// Using placeholder images - you can replace with actual photos
const photos = [
    { id: 1, emoji: '🎂', caption: 'Celebrate' },
    { id: 2, emoji: '🎈', caption: 'Party Time' },
    { id: 3, emoji: '🎁', caption: 'Gifts' },
    { id: 4, emoji: '🎉', caption: 'Joy' },
    { id: 5, emoji: '🌟', caption: 'Wishes' },
    { id: 6, emoji: '💖', caption: 'Love' },
];

const GallerySection = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { type: 'spring', stiffness: 100 }
        }
    };

    return (
        <section className="gallery-section" aria-labelledby="gallery-heading">
            <motion.div
                className="gallery-container"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
            >
                <motion.div className="gallery-header" variants={itemVariants}>
                    <h2 id="gallery-heading">Celebration Moments</h2>
                    <span className="decorative-line"></span>
                    <p>Memories that last forever</p>
                </motion.div>

                <div className="gallery-grid">
                    {photos.map((photo) => (
                        <motion.div
                            key={photo.id}
                            className="gallery-item"
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, rotate: Math.random() * 4 - 2 }}
                        >
                            <div className="gallery-emoji">{photo.emoji}</div>
                            <span className="gallery-caption">{photo.caption}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default GallerySection;
