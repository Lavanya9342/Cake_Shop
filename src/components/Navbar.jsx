import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Navbar({ isMenuOpen, setIsMenuOpen }) {
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="navbar">
      <h1 className="logo">Sweet Bites</h1>
      
      <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={() => setIsMenuOpen(false)}>&times;</button>
        <NavLink to="/" onClick={() => setIsMenuOpen(false)}>Home</NavLink>
        <NavLink to="/cakes" onClick={() => setIsMenuOpen(false)}>Our Cakes</NavLink>
        <NavLink to="/custom" onClick={() => setIsMenuOpen(false)}>Custom Orders</NavLink>
        <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</NavLink>
        
        <NavLink to="/cart" className="cart-link" onClick={() => setIsMenuOpen(false)}>
          🛒 Cart ({totalItems})
        </NavLink>
      </div>

      <button className="menu-toggle" onClick={() => setIsMenuOpen(true)}>
        &#9776; 
      </button>
    </nav>
  );
}