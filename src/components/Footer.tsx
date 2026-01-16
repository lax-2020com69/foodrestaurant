import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <p>
                © 2026 My Food Restaurant. All rights reserved. |
                <a href="/terms" className="footer-link">Terms of Service</a> |
                <a href="/privacy" className="footer-link">Privacy Policy</a>
            </p>
        </footer>
    );
};

export default Footer;
