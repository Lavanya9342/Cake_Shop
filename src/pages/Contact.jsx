import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function Contact() {
  const { showToast } = useContext(CartContext);
  return (
    <div className="page-section">
      <h3>Get In Touch</h3>
      <div className="form-container">
        <form onSubmit={(e) => { e.preventDefault(); showToast("Message sent successfully!"); }}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
}