import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Twitter, Github } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-info">
                        <h2 className="pixel-font">BLAZE <span className="accent">MC</span></h2>
                        <p>The only official store of the Blaze Mc Network. All purchases support server development and maintenance.</p>
                        <div className="social-links">
                            <a href="#"><Twitter size={20} /></a>
                            <a href="#"><MessageCircle size={20} /></a>
                            <a href="#"><Github size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h3>Support</h3>
                        <ul>
                            <li><Link to="/support">Contact Support</Link></li>
                            <li><a href="mailto:support@blazemcstore.com">support@blazemcstore.com</a></li>
                            <li><a href="#">Discord Server</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Legal</h3>
                        <ul>
                            <li><Link to="/tos">Terms of Service</Link></li>
                            <li><Link to="/refund">Refund Policy</Link></li>
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                            <li><Link to="/rules">Community Rules</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Blaze Mc Store. Not an official Minecraft product. We are not affiliated with or endorsed by Mojang or Microsoft.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
