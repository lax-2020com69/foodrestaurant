import React from 'react';
import './HeroSection.css';

const HeroSection: React.FC = () => {
    return (
        <section className="hero" id="hero">
            <div className="hero-overlay">
                <h2>Welcome to My Food Restaurant 🍕🍔</h2>
                <p>Delicious food delivered to your doorstep with love.</p>
                <a href="#menu" className="hero-btn-link">
                    <button className="hero-btn">Order Now</button>
                </a>
            </div>
        </section>
    );
};

export default HeroSection;
