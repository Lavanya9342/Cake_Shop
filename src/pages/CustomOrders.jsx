import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function CustomOrders() {
  const { showToast } = useContext(CartContext);
  return (
    <div className="page-section">
      <h3>Design Your Dream Cake</h3>
      <div className="form-container">
        <form onSubmit={(e) => { e.preventDefault(); showToast("Request sent successfully!"); }}>
          <div className="form-group">
            <label>Occasion</label>
            <select>
              <option>Birthday</option>
              <option>Wedding</option>
            </select>
          </div>
          <div className="form-group">
            <label>Flavor</label>
            <input type="text" required />
          </div>
          <div className="form-group">
            <label>Weight (Kg)</label>
            <input type="number" step="0.5" required />
          </div>
          <div className="form-group">
            <label>Instructions</label>
            <textarea rows="4"></textarea>
          </div>
          <button type="submit" className="submit-btn">Request Quote</button>
        </form>
      </div>
    </div>
  );
}