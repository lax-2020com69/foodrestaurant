import React from 'react';
import './Testimonials.css';

interface Testimonial {
    name: string;
    comment: string;
}

const testimonials: Testimonial[] = [
    { name: 'Alice', comment: 'The food is amazing! Highly recommend!' },
    { name: 'Bob', comment: 'Fast delivery and tasty dishes.' },
    { name: 'Charlie', comment: 'Great atmosphere and friendly staff.' },
    { name: 'Diana', comment: 'The desserts are heavenly!' },
];

const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="testimonials">
            <h2>What Our Customers Say</h2>
            <div className="testimonial-cards">
                {testimonials.map((t, index) => (
                    <div
                        key={index}
                        className="testimonial-card"
                        style={{ animationDelay: `${index * 0.3}s` }}
                    >
                        <p>"{t.comment}"</p>
                        <h4>- {t.name}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
