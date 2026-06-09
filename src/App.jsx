import React, { useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import { CartProvider, CartContext } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OurCakes from './pages/OurCakes';
import Cart from './pages/Cart';
import CustomOrders from './pages/CustomOrders';
import Contact from './pages/Contact';

function MainLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toastMsg } = useContext(CartContext); // Get toast state from context

  return (
    <div className="app-container">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {isMenuOpen && <div className="overlay" onClick={() => setIsMenuOpen(false)}></div>}

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cakes" element={<OurCakes />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/custom" element={<CustomOrders />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      {toastMsg && <div className="toast-notification">{toastMsg}</div>}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <MainLayout />
      </Router>
    </CartProvider>
  );
}