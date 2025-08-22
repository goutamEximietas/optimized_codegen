import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import OrderStatusTracker from '../src/components/OrderStatusTracker';
import { AuthProvider } from '../src/components/AuthProvider';
import api from '../src/services/api';

jest.mock('../src/services/api');

const mockUser = { roles: ['viewer'] };

jest.mock('../src/components/AuthProvider', () => {
  const originalModule = jest.requireActual('../src/components/AuthProvider');
  return {
    ...originalModule,
    useAuth: () => ({ user: mockUser }),
  };
});

describe('OrderStatusTracker', () => {
  beforeEach(() => {
    api.get.mockClear();
  });

  test('renders access denied if user lacks role', () => {
    jest.mock('../src/components/AuthProvider', () => ({ useAuth: () => ({ user: { roles: [] } }) }));
    render(
      <AuthProvider>
        <OrderStatusTracker orderId="123" />
      </AuthProvider>
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Access denied');
  });

  test('fetches and displays order status', async () => {
    api.get.mockResolvedValue({ data: { status: 'Processing', placedDate: '2024-01-01T12:00:00Z' } });
    render(
      <AuthProvider>
        <OrderStatusTracker orderId="123" />
      </AuthProvider>
    );
    expect(screen.getByText(/Loading order status/i)).toBeInTheDocument();
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/orders/123'));
    expect(screen.getByText(/Status: Processing/i)).toBeInTheDocument();
  });

  test('handles API error', async () => {
    api.get.mockRejectedValue({ response: { data: { message: 'Not found' } } });
    render(
      <AuthProvider>
        <OrderStatusTracker orderId="123" />
      </AuthProvider>
    );
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/orders/123'));
    expect(screen.getByRole('alert')).toHaveTextContent('Error: Not found');
  });

  test('handles network error', async () => {
    api.get.mockRejectedValue({});
    render(
      <AuthProvider>
        <OrderStatusTracker orderId="123" />
      </AuthProvider>
    );
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/orders/123'));
    expect(screen.getByRole('alert')).toHaveTextContent('Network error or server not reachable');
  });
});
