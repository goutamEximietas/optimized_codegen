import React, { useState } from 'react';
import axios from 'axios';
import authService from '../../services/authService';
import { handleApiError } from '../../utils/errorHandler';

interface OrderFormData {
  itemId: string;
  quantity: number;
  customerName: string;
  address: string;
}

const initialFormData: OrderFormData = {
  itemId: '',
  quantity: 1,
  customerName: '',
  address: '',
};

const OrderSubmission: React.FC = () => {
  const [formData, setFormData] = useState<OrderFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<OrderFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Partial<OrderFormData> = {};
    if (!formData.itemId.trim()) newErrors.itemId = 'Item ID is required';
    if (formData.quantity <= 0) newErrors.quantity = 'Quantity must be greater than zero';
    if (!formData.customerName.trim()) newErrors.customerName = 'Customer name is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!validate()) return;
    if (!authService.isAuthenticated()) {
      setMessage('You must be logged in to submit an order.');
      return;
    }
    setSubmitting(true);
    try {
      const token = authService.getAccessToken();
      await axios.post('/api/v1/orders', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Order submitted successfully.');
      setFormData(initialFormData);
    } catch (error) {
      setMessage(handleApiError(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="itemId">Item ID:</label>
        <input
          type="text"
          id="itemId"
          name="itemId"
          value={formData.itemId}
          onChange={handleChange}
          disabled={submitting}
        />
        {errors.itemId && <span style={{ color: 'red' }}>{errors.itemId}</span>}
      </div>
      <div>
        <label htmlFor="quantity">Quantity:</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          disabled={submitting}
          min={1}
        />
        {errors.quantity && <span style={{ color: 'red' }}>{errors.quantity}</span>}
      </div>
      <div>
        <label htmlFor="customerName">Customer Name:</label>
        <input
          type="text"
          id="customerName"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          disabled={submitting}
        />
        {errors.customerName && <span style={{ color: 'red' }}>{errors.customerName}</span>}
      </div>
      <div>
        <label htmlFor="address">Address:</label>
        <textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          disabled={submitting}
        />
        {errors.address && <span style={{ color: 'red' }}>{errors.address}</span>}
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Order'}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
};

export default OrderSubmission;
