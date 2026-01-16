import React, { useState } from 'react';
import './Header.css';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="logo">🍔 My Food Restaurant</div>
            <nav>
                <ul className={`nav-list ${isMenuOpen ? 'active' : ''}`}>
                    <li><a href="#hero">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#menu">Menu</a></li>
                    <li><a href="#testimonials">Testimonials</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
                {/* Hamburger or Close Icon */}
                <div className="hamburger" onClick={toggleMenu}>
                    <span className={`bar ${isMenuOpen ? 'rotate1' : ''}`}></span>
                    <span className={`bar ${isMenuOpen ? 'opacity0' : ''}`}></span>
                    <span className={`bar ${isMenuOpen ? 'rotate2' : ''}`}></span>
                </div>
            </nav>
        </header>
    );
};

export default Header;
