import React from 'react';
import Hero from '../components/home/Hero';
import ProductCard from '../components/products/ProductCard';
import { products, categories } from '../data/products';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, TrendingUp, Zap } from 'lucide-react';
import './Home.css';

const Home = () => {
    const featuredRanks = products.filter(p => p.category === 'ranks').slice(0, 3);
    const hotDeals = products.filter(p => p.category === 'coins' || p.category === 'keys').slice(0, 4);

    return (
        <div className="home-page">
            <Hero />

            <section className="featured-categories py-10">
                <div className="container">
                    <h2 className="section-title">Shop by Category</h2>
                    <div className="category-grid">
                        {categories.map(cat => (
                            <Link key={cat.id} to={`/category/${cat.id}`} className="category-btn glass-card">
                                <span className="cat-name">{cat.name}</span>
                                <ArrowRight size={18} />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="server-status py-10">
                <div className="container">
                    <div className="status-banner glass-card">
                        <div className="status-info">
                            <span className="dot"></span>
                            <div>
                                <h3>SERVER IS ONLINE</h3>
                                <p>Join <strong>542 players</strong> currently online!</p>
                            </div>
                        </div>
                        <div className="connect-area">
                            <code className="ip-box">play.blazemc.com</code>
                            <button className="btn-primary" onClick={() => {
                                navigator.clipboard.writeText('play.blazemc.com');
                                alert('IP Copied!');
                            }}>Copy IP</button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="featured-products py-10 bg-alt">
                <div className="container">
                    <div className="flex-between mb-2">
                        <h2 className="section-title">Popular Ranks</h2>
                        <Link to="/category/ranks" className="view-all">
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>
                    <div className="products-grid">
                        {featuredRanks.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="trending py-10">
                <div className="container">
                    <h2 className="section-title">Trending Items</h2>
                    <div className="products-grid">
                        {hotDeals.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="trust py-10">
                <div className="container">
                    <div className="trust-grid glass-card">
                        <div className="trust-item">
                            <Zap className="accent" size={32} />
                            <h4>Instant Delivery</h4>
                            <p>Receive your items within seconds of purchase.</p>
                        </div>
                        <div className="trust-item">
                            <Star className="accent" size={32} />
                            <h4>Top Rated</h4>
                            <p>Thousands of satisfied players on our network.</p>
                        </div>
                        <div className="trust-item">
                            <TrendingUp className="accent" size={32} />
                            <h4>Support Us</h4>
                            <p>All proceeds go towards better hardware and developers.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
