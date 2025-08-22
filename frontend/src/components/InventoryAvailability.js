import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function InventoryAvailability({ itemId }) {
  const [availability, setAvailability] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!itemId) {
      setAvailability(null);
      setError('Invalid item ID');
      return;
    }

    let isMounted = true;
    const fetchAvailability = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/inventory/${itemId}`);
        if (isMounted) {
          setAvailability(response.data);
          setError(null);
          setRetryCount(0);
        }
      } catch (err) {
        if (!isMounted) return;
        if (err.response && err.response.status === 429) {
          // Rate limited, retry with exponential backoff
          const delay = Math.min(1000 * 2 ** retryCount, 30000);
          setTimeout(() => {
            setRetryCount((prev) => prev + 1);
          }, delay);
          setError('Rate limit exceeded, retrying...');
        } else if (err.response) {
          setError(`Error: ${err.response.data.message || 'Failed to fetch inventory availability'}`);
        } else {
          setError('Network error or server not reachable');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchAvailability();

    return () => {
      isMounted = false;
    };
  }, [itemId, retryCount]);

  if (loading) {
    return <div>Loading inventory availability...</div>;
  }

  if (error) {
    return <div role="alert" style={{ color: 'red' }}>{error}</div>;
  }

  if (!availability) {
    return <div>No availability data.</div>;
  }

  return (
    <div aria-label="Inventory Availability">
      <h2>Inventory Availability for Item ID: {itemId}</h2>
      <p>Available Quantity: {availability.availableQuantity}</p>
      <p>Last Updated: {new Date(availability.lastUpdated).toLocaleString()}</p>
    </div>
  );
}
