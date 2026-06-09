import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [toastMsg, setToastMsg] = useState('');
  
  const [cart, setCart] = useState(() => {
    const savedData = localStorage.getItem('sweetBitesCart');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('sweetBitesCart', JSON.stringify(cart));
  }, [cart]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const addToCart = (cake) => {
    setCart((prevCart) => {
      const existingCake = prevCart.find(item => item.id === cake.id);
      if (existingCake) {
        return prevCart.map(item => item.id === cake.id ? { ...item, qty: item.qty + 1 } : item);
      } else {
        return [...prevCart, { ...cake, qty: 1 }];
      }
    });
    showToast(`✅ ${cake.name} added to cart!`);
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter(item => item.id !== id));
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, showToast, toastMsg }}>
      {children} 
    </CartContext.Provider>
  );
}