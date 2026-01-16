import React from 'react';
import './About.css';

const About: React.FC = () => {
    return (
        <section id="about" className="about">
            <div className="about-content">
                <div className="about-text">
                    <h2>About Us</h2>
                    <p>
                        At My Food Restaurant, we believe in serving delicious, fresh, and high-quality meals.
                        Our chefs prepare each dish with love, ensuring every bite is unforgettable.
                        From classic favorites to creative specialties, every plate tells a story.
                    </p>
                </div>
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
                        alt="Delicious Food"
                    />
                </div>
            </div>
        </section>
    );
};

export default About;
