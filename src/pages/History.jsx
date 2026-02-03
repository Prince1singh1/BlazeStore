import React from 'react';
import { useStore } from '../context/StoreContext';
import { Clock, CheckCircle2, ChevronDown, ExternalLink, Key, Lock, User } from 'lucide-react';
import { motion } from 'framer-motion';
import './History.css';

const History = () => {
    const { history } = useStore();

    if (history.length === 0) {
        return (
            <div className="container py-20 text-center empty-history">
                <Clock size={64} className="mb-4 text-muted" />
                <h2 className="pixel-font">No Payment History</h2>
                <p>Your previous purchases will show up here after a successful checkout.</p>
            </div>
        );
    }

    return (
        <div className="history-page py-10">
            <div className="container">
                <h1 className="section-title">Payment History</h1>

                <div className="history-list">
                    {history.map((tx, idx) => (
                        <motion.div
                            key={tx.id}
                            className="history-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <div className="history-header">
                                <div className="tx-meta">
                                    <span className="tx-date">
                                        <Clock size={14} />
                                        {new Date(tx.date).toLocaleDateString()} {new Date(tx.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                    <span className="tx-id">ID: {tx.id}</span>
                                </div>
                                <div className="tx-status">
                                    <CheckCircle2 size={16} className="accent" />
                                    <span>Success</span>
                                </div>
                            </div>

                            <div className="history-body">
                                <div className="order-items">
                                    {tx.items.map((item, i) => (
                                        <div key={i} className="history-item">
                                            <span className="item-icon">{item.icon}</span>
                                            <span className="item-name">{item.name} x{item.quantity}</span>
                                            <span className="item-price">{tx.currency.symbol}{(item.price * tx.currency.rate).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="access-details-section">
                                    <h4>Access Details & Credentials</h4>
                                    <div className="access-info-grid">
                                        {tx.accessDetails.map((detail, i) => (
                                            <div key={i} className="access-card">
                                                <p className="access-item-title">{detail.itemName}</p>
                                                <div className="cred-row">
                                                    <ExternalLink size={14} />
                                                    <span>Claim Link:</span>
                                                    <a href={detail.link} target="_blank" rel="noreferrer">Open Link</a>
                                                </div>
                                                <div className="cred-row">
                                                    <User size={14} />
                                                    <span>Temp ID:</span>
                                                    <code>{detail.tempId}</code>
                                                </div>
                                                <div className="cred-row">
                                                    <Lock size={14} />
                                                    <span>Temp Pass:</span>
                                                    <code>{detail.tempPass}</code>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="history-footer">
                                <div className="tx-user">
                                    <User size={16} />
                                    <span>Sent to: <strong>{tx.username}</strong> ({tx.version})</span>
                                </div>
                                <div className="tx-total">
                                    Total: {tx.currency.symbol}{(tx.total * tx.currency.rate).toFixed(2)}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default History;
