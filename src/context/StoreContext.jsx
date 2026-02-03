/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { currencies } from '../data/products';

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('blaze_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [username, setUsername] = useState(() => {
        return localStorage.getItem('blaze_username') || '';
    });

    const [version, setVersion] = useState(() => {
        return localStorage.getItem('blaze_version') || 'java';
    });

    const [currency, setCurrency] = useState(() => {
        const savedCurrency = localStorage.getItem('blaze_currency');
        return savedCurrency ? JSON.parse(savedCurrency) : currencies[0];
    });

    const [history, setHistory] = useState(() => {
        const savedHistory = localStorage.getItem('blaze_history');
        return savedHistory ? JSON.parse(savedHistory) : [];
    });

    useEffect(() => {
        localStorage.setItem('blaze_cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        localStorage.setItem('blaze_username', username);
    }, [username]);

    useEffect(() => {
        localStorage.setItem('blaze_version', version);
    }, [version]);

    useEffect(() => {
        localStorage.setItem('blaze_currency', JSON.stringify(currency));
    }, [currency]);

    useEffect(() => {
        localStorage.setItem('blaze_history', JSON.stringify(history));
    }, [history]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => setCart([]);

    const formatPrice = (priceInINR) => {
        const converted = priceInINR * currency.rate;
        return `${currency.symbol}${converted.toLocaleString(undefined, {
            minimumFractionDigits: currency.code === 'INR' ? 0 : 2,
            maximumFractionDigits: 2,
        })}`;
    };

    const getTotal = () => {
        return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    };

    const addToHistory = (paymentId, items) => {
        const newTransaction = {
            id: paymentId,
            date: new Date().toISOString(),
            items: [...items],
            total: getTotal(),
            currency: { ...currency },
            username: username,
            version: version,
            // Mocking the "links, ID, password" requested for items
            accessDetails: items.map(item => ({
                itemName: item.name,
                link: `https://store.blazemc.com/claim/${paymentId}`,
                tempId: `B-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
                tempPass: Math.random().toString(36).substr(2, 8)
            }))
        };
        setHistory(prev => [newTransaction, ...prev]);
    };

    return (
        <StoreContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                username,
                setUsername,
                version,
                setVersion,
                currency,
                setCurrency,
                formatPrice,
                getTotal,
                history,
                addToHistory,
            }}
        >
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
};
