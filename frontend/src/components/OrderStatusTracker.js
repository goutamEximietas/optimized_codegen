import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthProvider';

export default function OrderStatusTracker({ orderId }) {
  const { user } = useAuth();
  const [orderStatus, setOrderStatus] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Role-based access control: only allow users with 'viewer' or 'admin' role
  const hasAccess = user && (user.roles?.includes('admin') || user.roles?.includes('viewer'));

  useEffect(() => {
    if (!orderId || !hasAccess) {
      setOrderStatus(null);
      setError('Access denied or invalid order ID');
      return;
    }

    const fetchOrderStatus = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/orders/${orderId}`);
        setOrderStatus(response.data);
      } catch (err) {
        if (err.response) {
          setError(`Error: ${err.response.data.message || 'Failed to fetch order status'}`);
        } else {
          setError('Network error or server not reachable');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrderStatus();
  }, [orderId, hasAccess]);

  if (!hasAccess) {
    return <div role="alert" style={{ color: 'red' }}>Access denied</div>;
  }

  if (loading) {
    return <div>Loading order status...</div>;
  }

  if (error) {
    return <div role="alert" style={{ color: 'red' }}>{error}</div>;
  }

  if (!orderStatus) {
    return <div>No order status available.</div>;
  }

  return (
    <div aria-label="Order Status">
      <h2>Order Status for ID: {orderId}</h2>
      <p>Status: {orderStatus.status}</p>
      <p>Placed on: {new Date(orderStatus.placedDate).toLocaleString()}</p>
      {/* Additional order details can be displayed here */}
    </div>
  );
}
