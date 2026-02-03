import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { currencies, categories } from '../../data/products';
import './Header.css';

const Header = () => {
    const { cart, currency, setCurrency, username } = useStore();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
    const navigate = useNavigate();

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="header">
            <div className="top-bar">
                <div className="container flex-between">
                    <div className="server-ip">
                        <span className="dot"></span>
                        Server IP: <span className="ip">play.blazemc.com</span>
                    </div>
                    <div className="top-nav-right">
                        <div className="currency-selector" onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}>
                            <Globe size={16} />
                            <span>{currency.code}</span>
                            <ChevronDown size={14} />
                            {isCurrencyOpen && (
                                <div className="currency-dropdown glass-card">
                                    {currencies.map((c) => (
                                        <div
                                            key={c.code}
                                            className="currency-option"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setCurrency(c);
                                                setIsCurrencyOpen(false);
                                            }}
                                        >
                                            {c.code} ({c.symbol})
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="user-status">
                            <User size={16} />
                            <span>{username || 'Guest'}</span>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="main-nav">
                <div className="container flex-between">
                    <Link to="/" className="logo-area">
                        <h1 className="pixel-font">BLAZE <span className="accent">MC</span></h1>
                        <p className="sub-logo">Official Store</p>
                    </Link>

                    <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                        <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        {categories.map(cat => (
                            <Link key={cat.id} to={`/category/${cat.id}`} onClick={() => setIsMenuOpen(false)}>
                                {cat.name}
                            </Link>
                        ))}
                        <Link to="/support" onClick={() => setIsMenuOpen(false)}>Support</Link>
                        <Link to="/history" onClick={() => setIsMenuOpen(false)}>History</Link>
                    </div>

                    <div className="nav-actions">
                        <button className="cart-btn" onClick={() => navigate('/cart')}>
                            <ShoppingCart size={24} />
                            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
                        </button>
                        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
