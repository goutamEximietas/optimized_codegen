import { useEffect, useState } from 'react';
import api from '../services/api';
import { getOfflineOrders, clearOfflineOrders } from '../utils/offlineStorage';

export default function useOfflineSync() {
  const [syncStatus, setSyncStatus] = useState('idle'); // idle, syncing, error
  const [syncError, setSyncError] = useState(null);

  useEffect(() => {
    async function syncOfflineOrders() {
      const offlineOrders = getOfflineOrders();
      if (offlineOrders.length === 0) {
        setSyncStatus('idle');
        return;
      }

      setSyncStatus('syncing');
      setSyncError(null);

      try {
        for (const order of offlineOrders) {
          await api.post('/orders', order);
        }
        clearOfflineOrders();
        setSyncStatus('idle');
      } catch (error) {
        setSyncStatus('error');
        setSyncError(error.message || 'Sync failed');
      }
    }

    function handleOnline() {
      syncOfflineOrders();
    }

    window.addEventListener('online', handleOnline);

    // Attempt sync on mount if online
    if (navigator.onLine) {
      syncOfflineOrders();
    }

    return () => {
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  return { syncStatus, syncError };
}
