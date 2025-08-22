import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { RateLimiter } from '../../utils/rateLimiter';
import authService from '../../services/authService';
import { handleApiError } from '../../utils/errorHandler';

interface InventoryDisplayProps {
  itemId: string;
}

interface InventoryData {
  itemId: string;
  availableQuantity: number;
  status: string;
}

const rateLimiter = new RateLimiter(5, 1000); // max 5 requests per second

const InventoryDisplay: React.FC<InventoryDisplayProps> = ({ itemId }) => {
  const [inventory, setInventory] = useState<InventoryData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const fetchInventory = () => {
      if (!authService.isAuthenticated()) {
        setError('You must be logged in to view inventory.');
        setLoading(false);
        return;
      }

      rateLimiter.enqueue(async () => {
        try {
          const token = authService.getAccessToken();
          const response = await axios.get(`/api/v1/inventory/${itemId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setInventory(response.data);
          setError(null);
        } catch (err) {
          setError(handleApiError(err));
          setInventory(null);
        } finally {
          setLoading(false);
        }
      });
    };

    fetchInventory();
  }, [itemId]);

  if (loading) return <p>Loading inventory...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!inventory) return null;

  return (
    <div>
      <h3>Inventory Status for Item {inventory.itemId}</h3>
      <p>Available Quantity: {inventory.availableQuantity}</p>
      <p>Status: {inventory.status}</p>
    </div>
  );
};

export default InventoryDisplay;
