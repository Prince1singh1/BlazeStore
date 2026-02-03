import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShieldCheck, Calendar, Zap, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const { username, setUsername, version, setVersion } = useStore();
    const [inputValue, setInputValue] = useState(username);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = inputValue.trim();
        // Minecraft usernames are 3-16 characters, alphanumeric and underscore
        const isValid = /^[a-zA-Z0-9_]{3,16}$/.test(trimmed);

        if (isValid) {
            setUsername(trimmed);
            setError('');
        } else {
            setError("Invalid username. Use 3-16 alphanumeric characters.");
        }
    };

    return (
        <motion.section
            className="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <div className="hero-flex">
                    <motion.div
                        className="hero-text"
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        <div className="badge">Special Offer Ends on 7 February</div>
                        <h1 className="pixel-font">Blaze Mc Store</h1>
                        <p className="hero-lead">The Only Official Store for Blaze Mc Network</p>

                        <div className="promo-cards">
                            <div className="promo-card glass-card">
                                <Zap className="accent" size={24} />
                                <div>
                                    <h4>Flash Deals</h4>
                                    <p>Up to 50% off select ranks</p>
                                </div>
                            </div>
                            <div className="promo-card glass-card">
                                <Award className="accent" size={24} />
                                <div>
                                    <h4>New Tags</h4>
                                    <p>Check out seasonal items</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="login-box glass-card"
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        <h3>Login to Continue</h3>
                        <p className="note">Enter your Minecraft username to start shopping.</p>

                        <form onSubmit={handleSubmit}>
                            <div className="version-tabs">
                                <button
                                    type="button"
                                    className={version === 'java' ? 'active' : ''}
                                    onClick={() => setVersion('java')}
                                >
                                    Java Edition
                                </button>
                                <button
                                    type="button"
                                    className={version === 'bedrock' ? 'active' : ''}
                                    onClick={() => setVersion('bedrock')}
                                >
                                    Bedrock
                                </button>
                            </div>

                            <div className="input-group">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => {
                                        setInputValue(e.target.value);
                                        if (error) setError('');
                                    }}
                                    placeholder="Minecraft Username"
                                    required
                                />
                            </div>

                            {error && <div className="error-message">{error}</div>}

                            <div className="warning">
                                <ShieldCheck size={14} />
                                <span>Usernames are case-sensitive. Please be exact.</span>
                            </div>

                            <button type="submit" className="btn-primary w-full">
                                Continue Shopping
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default Hero;
