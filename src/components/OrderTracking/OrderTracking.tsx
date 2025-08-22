import React, { useEffect, useState } from 'react';
import axios from 'axios';
import authService from '../../services/authService';
import { handleApiError } from '../../utils/errorHandler';

interface OrderDetails {
  orderId: string;
  itemId: string;
  quantity: number;
  customerName: string;
  address: string;
  status: string;
  trackingInfo?: string;
  userRole: string; // Role of the current user for RBAC
}

interface OrderTrackingProps {
  orderId: string;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ orderId }) => {
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      setError(null);
      if (!authService.isAuthenticated()) {
        setError('You must be logged in to view order details.');
        setLoading(false);
        return;
      }
      try {
        const token = authService.getAccessToken();
        const response = await axios.get(`/api/v1/orders/${orderId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const orderData: OrderDetails = response.data;
        // RBAC enforcement: only allow if userRole matches or is admin
        if (orderData.userRole !== 'admin' && orderData.userRole !== 'user') {
          setError('Access denied. You do not have permission to view this order.');
          setOrder(null);
        } else {
          setOrder(orderData);
        }
      } catch (err) {
        setError(handleApiError(err));
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) return <p>Loading order details...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!order) return null;

  return (
    <div>
      <h2>Order Details</h2>
      <p><strong>Order ID:</strong> {order.orderId}</p>
      <p><strong>Item ID:</strong> {order.itemId}</p>
      <p><strong>Quantity:</strong> {order.quantity}</p>
      <p><strong>Customer Name:</strong> {order.customerName}</p>
      <p><strong>Address:</strong> {order.address}</p>
      <p><strong>Status:</strong> {order.status}</p>
      {order.trackingInfo && <p><strong>Tracking Info:</strong> {order.trackingInfo}</p>}
    </div>
  );
};

export default OrderTracking;
