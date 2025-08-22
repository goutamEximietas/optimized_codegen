import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderTracking from '../../components/OrderTracking/OrderTracking';
import authService from '../../services/authService';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock('../../services/authService');
const mockedAuthService = authService as jest.Mocked<typeof authService>;

describe('OrderTracking Component', () => {
  const orderId = 'order123';

  beforeEach(() => {
    mockedAuthService.isAuthenticated.mockReturnValue(true);
    mockedAuthService.getAccessToken.mockReturnValue('fake-token');
  });

  test('renders loading state initially', () => {
    render(<OrderTracking orderId={orderId} />);
    expect(screen.getByText(/Loading order details/i)).toBeInTheDocument();
  });

  test('displays order details on success', async () => {
    const orderData = {
      orderId: 'order123',
      itemId: 'item123',
      quantity: 2,
      customerName: 'John Doe',
      address: '123 Main St',
      status: 'Shipped',
      trackingInfo: 'Tracking123',
      userRole: 'user',
    };
    mockedAxios.get.mockResolvedValue({ data: orderData });

    render(<OrderTracking orderId={orderId} />);

    expect(await screen.findByText(/Order ID: order123/i)).toBeInTheDocument();
    expect(screen.getByText(/Status: Shipped/i)).toBeInTheDocument();
  });

  test('shows access denied for unauthorized role', async () => {
    const orderData = {
      orderId: 'order123',
      itemId: 'item123',
      quantity: 2,
      customerName: 'John Doe',
      address: '123 Main St',
      status: 'Shipped',
      userRole: 'guest',
    };
    mockedAxios.get.mockResolvedValue({ data: orderData });

    render(<OrderTracking orderId={orderId} />);

    expect(await screen.findByText(/Access denied/i)).toBeInTheDocument();
  });

  test('shows error on fetch failure', async () => {
    mockedAxios.get.mockRejectedValue(new Error('Network Error'));
    render(<OrderTracking orderId={orderId} />);
    expect(await screen.findByText(/An unknown error occurred/i)).toBeInTheDocument();
  });
});
