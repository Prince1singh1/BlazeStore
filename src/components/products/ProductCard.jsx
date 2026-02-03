import React from 'react';
import { ShoppingCart, Plus, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart, formatPrice, cart } = useStore();
    const isInCart = cart.some(item => item.id === product.id);

    return (
        <motion.div
            className="product-card glass-card"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -10 }}
        >
            <div className="product-icon">{product.icon}</div>
            {product.bonus && <div className="bonus-tag">{product.bonus}</div>}

            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="description">{product.description}</p>

                {product.features && (
                    <ul className="features-list">
                        {product.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx}>
                                <Check size={12} className="accent" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="product-footer">
                <div className="price">{formatPrice(product.price)}</div>
                <button
                    className={`btn-add ${isInCart ? 'in-cart' : ''}`}
                    onClick={() => addToCart(product)}
                >
                    {isInCart ? 'Add More' : 'Add to Cart'}
                    <Plus size={16} />
                </button>
            </div>
        </motion.div>
    );
};

export default ProductCard;
