import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { allCakes } from '../data/cakes';

export default function OurCakes() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="page-section">
      <h3>All Our Cakes</h3>
      <div className="cake-grid">
        {allCakes.map((cake) => (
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
  );
}