import { motion } from 'framer-motion';
import './QuoteSection.css';

const QuoteSection = () => {
    return (
        <section className="quote-section" aria-label="Birthday quote">
            <motion.div
                className="quote-container"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <div className="quote-decoration" aria-hidden="true">✦</div>

                <blockquote className="quote-text">
                    "Age is merely the number of years the world has been enjoying you."
                </blockquote>

                <cite className="quote-author">— Birthday Wisdom</cite>

                <div className="quote-decoration bottom" aria-hidden="true">✦</div>
            </motion.div>
        </section>
    );
};

export default QuoteSection;
