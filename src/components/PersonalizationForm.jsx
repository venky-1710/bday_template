import { motion } from 'framer-motion';
import './PersonalizationForm.css';

const PersonalizationForm = ({
    formData,
    setFormData,
    onSubmit
}) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) onSubmit(formData);
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.3 }
        }
    };

    return (
        <section
            className="personalization-section"
            aria-labelledby="personalization-heading"
        >
            <motion.div
                className="personalization-container"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
            >
                <motion.div className="personalization-header" variants={itemVariants}>
                    <h2 id="personalization-heading">Personalize Your Wish</h2>
                    <span className="decorative-line"></span>
                    <p>Create a custom birthday message for someone special</p>
                </motion.div>

                <motion.form
                    className="personalization-form card glass"
                    onSubmit={handleSubmit}
                    variants={itemVariants}
                >
                    <div className="form-group">
                        <label htmlFor="recipientName">
                            Recipient's Name
                            <span className="required" aria-hidden="true">*</span>
                        </label>
                        <input
                            type="text"
                            id="recipientName"
                            name="recipientName"
                            value={formData.recipientName}
                            onChange={handleChange}
                            placeholder="Enter their name"
                            required
                            aria-required="true"
                            maxLength={50}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="customMessage">
                            Custom Message
                        </label>
                        <textarea
                            id="customMessage"
                            name="customMessage"
                            value={formData.customMessage}
                            onChange={handleChange}
                            placeholder="Write your heartfelt birthday message here..."
                            rows={4}
                            maxLength={500}
                            aria-describedby="message-hint"
                        />
                        <span id="message-hint" className="form-hint">
                            {formData.customMessage.length}/500 characters
                        </span>
                    </div>

                    <div className="form-group">
                        <label htmlFor="senderName">
                            Your Name
                        </label>
                        <input
                            type="text"
                            id="senderName"
                            name="senderName"
                            value={formData.senderName}
                            onChange={handleChange}
                            placeholder="Sign your wish"
                            maxLength={50}
                        />
                    </div>

                    <motion.button
                        type="submit"
                        className="btn btn-primary submit-btn"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        ✨ Update Greeting
                    </motion.button>
                </motion.form>

                {/* Live Preview */}
                <motion.div
                    className="preview-card card"
                    variants={itemVariants}
                    aria-live="polite"
                    aria-label="Preview of your personalized greeting"
                >
                    <span className="preview-label">Live Preview</span>
                    <h3 className="preview-title">
                        Happy Birthday, {formData.recipientName || 'Friend'}!
                    </h3>
                    <p className="preview-message">
                        {formData.customMessage || 'Your custom message will appear here...'}
                    </p>
                    {formData.senderName && (
                        <p className="preview-signature">
                            With love, {formData.senderName}
                        </p>
                    )}
                </motion.div>
            </motion.div>
        </section>
    );
};

export default PersonalizationForm;
