import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, clearCart, showToast } = useContext(CartContext);

  const totalPrice = cart.reduce((sum, item) => {
    const priceNumber = parseInt(item.price.replace('₹', ''));
    return sum + (priceNumber * item.qty);
  }, 0);

  const handleCheckout = () => {
    showToast(`Order placed successfully for ₹${totalPrice}!`);
    clearCart();
  };

  return (
    <div className="page-section">
      <h3>Your Shopping Cart</h3>
      <div className="cart-container">
        {cart.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6b7280' }}>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <img src={item.img} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.price} x {item.qty}</p>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
            <div className="cart-total">
              <span>Total:</span>
              <span style={{ color: '#db2777' }}>₹{totalPrice}</span>
            </div>
            <div style={{ textAlign: 'right', marginTop: '1.5rem' }}>
              <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}