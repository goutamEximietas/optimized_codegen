import React, { useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthProvider';

export default function OrderSubmissionForm() {
  const { authTokens } = useAuth();
  const [formData, setFormData] = useState({
    item: '',
    quantity: 1,
  });
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    if (!formData.item.trim()) {
      setError('Item is required');
      return false;
    }
    if (formData.quantity <= 0) {
      setError('Quantity must be greater than zero');
      return false;
    }
    setError(null);
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === 'quantity' ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const response = await api.post('/orders', formData);
      setSuccessMessage(`Order submitted successfully. Order ID: ${response.data.id}`);
      setFormData({ item: '', quantity: 1 });
    } catch (err) {
      if (err.response) {
        setError(`Error: ${err.response.data.message || 'Failed to submit order'}`);
      } else {
        setError('Network error or server not reachable');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Order Submission Form">
      <div>
        <label htmlFor="item">Item:</label>
        <input
          type="text"
          id="item"
          name="item"
          value={formData.item}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>
      <div>
        <label htmlFor="quantity">Quantity:</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          min="1"
          required
          aria-required="true"
        />
      </div>
      <button type="submit" disabled={loading} aria-busy={loading}>
        {loading ? 'Submitting...' : 'Submit Order'}
      </button>
      {error && <div role="alert" style={{ color: 'red' }}>{error}</div>}
      {successMessage && <div role="status" style={{ color: 'green' }}>{successMessage}</div>}
    </form>
  );
}
