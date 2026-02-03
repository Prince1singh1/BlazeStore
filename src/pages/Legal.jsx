import React from 'react';
import './Legal.css';

const LegalPage = ({ title, content }) => {
    return (
        <div className="legal-page py-20">
            <div className="container narrow">
                <h1 className="section-title">{title}</h1>
                <div className="legal-content glass-card p-10">
                    {content}
                </div>
            </div>
        </div>
    );
};

export const Support = () => (
    <LegalPage
        title="Support"
        content={
            <>
                <h2>Need Assistance?</h2>
                <p>Our support team is available to help with any issues related to your purchase or the store.</p>
                <div className="contact-methods mt-4">
                    <div className="method">
                        <h3>Email Support</h3>
                        <p>Email us at <strong>support@blazemcstore.com</strong>. Expect a response within 24-48 hours.</p>
                    </div>
                    <div className="method">
                        <h3>Discord Support</h3>
                        <p>Join our Discord server and open a ticket in the #support channel for faster assistance.</p>
                    </div>
                </div>
            </>
        }
    />
);

export const ToS = () => (
    <LegalPage title="Terms of Service" content={<p>Terms and conditions for using the Blaze Mc Store...</p>} />
);

export const Refund = () => (
    <LegalPage
        title="Refund Policy"
        content={
            <>
                <h2>No Refunds</h2>
                <p>All sales are final. Since our products are digital digital goods, they cannot be returned. Any attempts at chargebacks will result in a permanent ban from the network.</p>
            </>
        }
    />
);

export const Privacy = () => (
    <LegalPage title="Privacy Policy" content={<p>Your data is safe with us. We only collect what's necessary for the transaction.</p>} />
);

export const Rules = () => (
    <LegalPage title="Community Rules" content={<p>Follow the rules or get banned. No griefing, no hacking.</p>} />
);
