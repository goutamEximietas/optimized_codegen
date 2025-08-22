// Utility module for offline data storage and synchronization

const OFFLINE_ORDERS_KEY = 'offlineOrdersQueue';

export function getOfflineOrders() {
  const data = localStorage.getItem(OFFLINE_ORDERS_KEY);
  return data ? JSON.parse(data) : [];
}

export function addOfflineOrder(order) {
  const orders = getOfflineOrders();
  orders.push(order);
  localStorage.setItem(OFFLINE_ORDERS_KEY, JSON.stringify(orders));
}

export function clearOfflineOrders() {
  localStorage.removeItem(OFFLINE_ORDERS_KEY);
}
