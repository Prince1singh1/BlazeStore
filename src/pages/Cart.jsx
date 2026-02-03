import React from 'react';
import { useStore } from '../context/StoreContext';
import { Trash2, Plus, Minus, ArrowRight, ShieldAlert, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Cart.css';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, getTotal, formatPrice, username, clearCart, addToHistory } = useStore();
    const navigate = useNavigate();

    const handleRazorpayCheckout = () => {
        const total = getTotal();
        const amountInPaise = Math.round(total * 100);

        const options = {
            key: "rzp_test_SBXMxeEPK1UYOj",
            amount: amountInPaise,
            currency: "INR", // Razorpay usually expects INR for test keys unless configured otherwise
            name: "Blaze Mc Store",
            description: `Payment for ${cart.length} items by ${username}`,
            image: "/vite.svg",
            handler: function (response) {
                addToHistory(response.razorpay_payment_id, cart);
                alert(`Payment Successful! \nPayment ID: ${response.razorpay_payment_id}\nYour items will be delivered to ${username} shortly.`);
                clearCart();
                navigate('/history');
            },
            prefill: {
                name: username,
            },
            notes: {
                minecraft_username: username,
                items: cart.map(item => `${item.name} x${item.quantity}`).join(', ')
            },
            theme: {
                color: "#38e038"
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    if (cart.length === 0) {
        return (
            <div className="container py-20 text-center empty-cart">
                <ShoppingBag size={64} className="mb-4 text-muted" />
                <h2 className="pixel-font">Your Cart is Empty</h2>
                <p className="mb-4">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/" className="btn-primary">Browse Store</Link>
            </div>
        );
    }

    return (
        <div className="cart-page py-10">
            <div className="container">
                <h1 className="section-title">Shopping Cart</h1>

                <div className="cart-layout">
                    <div className="cart-items-section">
                        <div className="cart-header-row">
                            <span className="col-product">Product</span>
                            <span className="col-price">Price</span>
                            <span className="col-qty">Quantity</span>
                            <span className="col-total">Total</span>
                        </div>

                        {cart.map(item => (
                            <div key={item.id} className="cart-item glass-card">
                                <div className="col-product">
                                    <div className="item-icon">{item.icon}</div>
                                    <div className="item-details">
                                        <h3>{item.name}</h3>
                                        <p>{item.category}</p>
                                    </div>
                                </div>
                                <div className="col-price">{formatPrice(item.price)}</div>
                                <div className="col-qty">
                                    <div className="qty-controls">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                                    </div>
                                </div>
                                <div className="col-total">
                                    <span>{formatPrice(item.price * item.quantity)}</span>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}><Trash2 size={16} /></button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <aside className="cart-summary glass-card">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>{formatPrice(getTotal())}</span>
                        </div>
                        <div className="summary-row">
                            <span>Transaction Fee</span>
                            <span>{formatPrice(0)}</span>
                        </div>
                        <div className="summary-total">
                            <span>Total</span>
                            <span>{formatPrice(getTotal())}</span>
                        </div>

                        {!username && (
                            <div className="username-warning">
                                <ShieldAlert size={16} />
                                <p>You must enter your Minecraft username before checkout.</p>
                                <Link to="/" className="btn-outline w-full mt-2">Set Username</Link>
                            </div>
                        )}

                        <button
                            className="btn-primary w-full mt-4"
                            disabled={!username}
                            onClick={handleRazorpayCheckout}
                        >
                            Checkout Now <ArrowRight size={18} />
                        </button>

                        <div className="payment-methods mt-4">
                            <p>Accepted Payment Methods</p>
                            <div className="method-icons">
                                {/* Simplified icons labels */}
                                <span>VISA</span>
                                <span>MASTERCARD</span>
                                <span>PAYPAL</span>
                                <span>UPI</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
