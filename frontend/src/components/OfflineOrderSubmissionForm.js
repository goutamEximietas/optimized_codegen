import React, { useState } from 'react';
import { addOfflineOrder } from '../utils/offlineStorage';
import useOfflineSync from '../hooks/useOfflineSync';

export default function OfflineOrderSubmissionForm() {
  const [formData, setFormData] = useState({ item: '', quantity: 1 });
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const { syncStatus, syncError } = useOfflineSync();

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!navigator.onLine) {
      addOfflineOrder(formData);
      setSuccessMessage('Order saved offline and will sync when online.');
      setFormData({ item: '', quantity: 1 });
      return;
    }

    setError('Online submission not implemented in this component.');
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Offline Order Submission Form">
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
      <button type="submit">Submit Order</button>
      {error && <div role="alert" style={{ color: 'red' }}>{error}</div>}
      {successMessage && <div role="status" style={{ color: 'green' }}>{successMessage}</div>}
      <div>Sync Status: {syncStatus}</div>
      {syncError && <div role="alert" style={{ color: 'red' }}>Sync Error: {syncError}</div>}
    </form>
  );
}
