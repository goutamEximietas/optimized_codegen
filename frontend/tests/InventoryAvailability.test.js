import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import InventoryAvailability from '../src/components/InventoryAvailability';
import api from '../src/services/api';

jest.mock('../src/services/api');

describe('InventoryAvailability', () => {
  beforeEach(() => {
    api.get.mockClear();
  });

  test('renders loading state', () => {
    render(<InventoryAvailability itemId="item1" />);
    expect(screen.getByText(/Loading inventory availability/i)).toBeInTheDocument();
  });

  test('fetches and displays availability', async () => {
    api.get.mockResolvedValue({ data: { availableQuantity: 10, lastUpdated: '2024-01-01T12:00:00Z' } });
    render(<InventoryAvailability itemId="item1" />);
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/inventory/item1'));
    expect(screen.getByText(/Available Quantity: 10/i)).toBeInTheDocument();
  });

  test('handles rate limiting with retry', async () => {
    jest.useFakeTimers();
    api.get.mockRejectedValueOnce({ response: { status: 429 } });
    api.get.mockResolvedValueOnce({ data: { availableQuantity: 5, lastUpdated: '2024-01-02T12:00:00Z' } });
    render(<InventoryAvailability itemId="item1" />);
    await waitFor(() => expect(api.get).toHaveBeenCalledTimes(1));
    expect(screen.getByRole('alert')).toHaveTextContent('Rate limit exceeded, retrying...');
    jest.advanceTimersByTime(1000);
    await waitFor(() => expect(api.get).toHaveBeenCalledTimes(2));
    jest.useRealTimers();
  });

  test('handles API error', async () => {
    api.get.mockRejectedValue({ response: { data: { message: 'Error fetching' } } });
    render(<InventoryAvailability itemId="item1" />);
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/inventory/item1'));
    expect(screen.getByRole('alert')).toHaveTextContent('Error: Error fetching');
  });

  test('handles network error', async () => {
    api.get.mockRejectedValue({});
    render(<InventoryAvailability itemId="item1" />);
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/inventory/item1'));
    expect(screen.getByRole('alert')).toHaveTextContent('Network error or server not reachable');
  });
});
