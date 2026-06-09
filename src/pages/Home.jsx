import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { allCakes } from '../data/cakes';

export default function Home() {
  const bestsellers = allCakes.slice(0, 3);
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  return (
    <>
      <div className="hero">
        <h2>Delicious Cakes For Every Occasion</h2>
        <p>Freshly baked, beautifully crafted, and delivered right to your door.</p>
        <button onClick={() => navigate('/cakes')}>Explore Menu</button>
      </div>
      <div className="page-section">
        <h3>Our Bestsellers</h3>
        <div className="cake-grid">
          {bestsellers.map((cake) => (
            <div key={cake.id} className="cake-card">
              <img src={cake.img} alt={cake.name} />
              <div className="cake-details">
                <h4>{cake.name}</h4>
                <p>{cake.price}</p>
                <button onClick={() => addToCart(cake)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}