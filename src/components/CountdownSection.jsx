import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './CountdownSection.css';

const CountdownSection = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });
    const [isBirthday, setIsBirthday] = useState(false);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const target = targetDate ? new Date(targetDate) : getNextBirthday();
            const difference = target - now;

            if (difference <= 0) {
                setIsBirthday(true);
                return;
            }

            setTimeLeft({
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            });
        };

        // Get next occurrence of birthday (for demo, using Dec 31)
        const getNextBirthday = () => {
            const now = new Date();
            const birthday = new Date(now.getFullYear(), 11, 31); // Dec 31
            if (birthday < now) {
                birthday.setFullYear(birthday.getFullYear() + 1);
            }
            return birthday;
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.5 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { type: 'spring', stiffness: 100 }
        }
    };

    if (isBirthday) {
        return (
            <section className="countdown-section birthday-active">
                <motion.div
                    className="countdown-container"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 100 }}
                >
                    <h2 className="birthday-message">🎉 It's Birthday Time! 🎉</h2>
                    <p className="birthday-sub">Let the celebration begin!</p>
                </motion.div>
            </section>
        );
    }

    return (
        <section className="countdown-section" aria-labelledby="countdown-heading">
            <motion.div
                className="countdown-container"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
            >
                <motion.h2 id="countdown-heading" variants={itemVariants}>
                    Countdown to the Big Day
                </motion.h2>
                <motion.span className="decorative-line" variants={itemVariants}></motion.span>

                <div className="countdown-grid">
                    {[
                        { value: timeLeft.days, label: 'Days' },
                        { value: timeLeft.hours, label: 'Hours' },
                        { value: timeLeft.minutes, label: 'Minutes' },
                        { value: timeLeft.seconds, label: 'Seconds' }
                    ].map((item, index) => (
                        <motion.div
                            key={item.label}
                            className="countdown-item"
                            variants={itemVariants}
                        >
                            <motion.span
                                className="countdown-value"
                                key={item.value}
                                initial={{ scale: 1.2 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.2 }}
                            >
                                {String(item.value).padStart(2, '0')}
                            </motion.span>
                            <span className="countdown-label">{item.label}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default CountdownSection;
