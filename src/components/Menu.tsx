import React, { useState } from 'react';
import './Menu.css';

interface MenuItem {
    name: string;
    basePrice: string; // base price for the item
    imageUrl: string;
    subcategories: { name: string; price: string }[]; // Added subcategories with prices
}

const menuItems: MenuItem[] = [
    {
        name: 'Burger',
        basePrice: '$5.99',
        imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB2n4b8LifasG-LU9jSDG3hf-XrKZOECroAcFQ4Feiz2SWBCwV7iPF_fsNaWmvFvVNHJw&usqp=CAU',
        subcategories: [
            { name: 'Veg', price: '$5.99' },
            { name: 'Non-Veg', price: '$6.99' },
            { name: 'Cheese', price: '$6.49' },
        ]
    },
    {
        name: 'Pizza',
        basePrice: '$8.99',
        imageUrl: 'https://assets.surlatable.com/m/15a89c2d9c6c1345/72_dpi_webp-REC-283110_Pizza-jpg',
        subcategories: [
            { name: 'Cheese', price: '$8.99' },
            { name: 'Veg', price: '$9.49' },
            { name: 'Meat Lovers', price: '$10.99' },
        ]
    },
    {
        name: 'Salad',
        basePrice: '$4.99',
        imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU2Yibirx2TfllGRmRGYcdxXSVQUGr0spOyZur0HnYwjwctuhLiU2IQD0OKhlB4Y5gITQ&usqp=CAU',
        subcategories: [
            { name: 'Vegan', price: '$4.99' },
            { name: 'Protein', price: '$5.99' },
        ]
    },
    {
        name: 'Pasta',
        basePrice: '$7.99',
        imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7K2ZJ_SbBp79L3a1-Kus90ThA-D3PW5_TGfs99DRzMt4mnyFhjSiArpq1NBm0TQy0PvA&usqp=CAU',
        subcategories: [
            { name: 'Veg', price: '$7.99' },
            { name: 'Seafood', price: '$9.49' },
            { name: 'Meat', price: '$8.99' },
        ]
    },
    {
        name: 'Dessert',
        basePrice: '$3.99',
        imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSePB3N5jsOWeuyyyt6DHf0-rRp-EZ0P-IWrwYU90q8WEBcGVkoGwsL5miN7DZDMWcpXvQ&usqp=CAU',
        subcategories: [
            { name: 'Cake', price: '$3.99' },
            { name: 'Ice Cream', price: '$4.49' },
            { name: 'Pastry', price: '$4.99' },
        ]
    },
];

const Menu: React.FC = () => {
    const [selectedSubcategory, setSelectedSubcategory] = useState<{ [key: string]: string }>({});

    const handleSubcategoryClick = (itemName: string, _subcategory: string, price: string) => {
        setSelectedSubcategory((prev) => ({
            ...prev,
            [itemName]: price,
        }));
    };

    return (
        <section id="menu" className="menu">
            <h2>Our Menu</h2>
            <ul className="menu-list">
                {menuItems.map((item, index) => (
                    <li key={index} className="menu-item" style={{ animationDelay: `${index * 0.3}s` }}>
                        <div className="item-image">
                            <img src={item.imageUrl} alt={item.name} />
                        </div>
                        <div className="item-details">
                            <span className="item-name">{item.name}</span>&nbsp;:&nbsp;
                            <span className="item-price">
                                {selectedSubcategory[item.name] || item.basePrice}
                            </span>
                            {/* Render subcategories */}
                            <div className="subcategories">
                                {item.subcategories.map((subcategory, subIndex) => (
                                    <span
                                        key={subIndex}
                                        className="subcategory"
                                        onClick={() => handleSubcategoryClick(item.name, subcategory.name, subcategory.price)}
                                    >
                                        {subcategory.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Menu;
