import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import InventoryDisplay from '../../components/InventoryDisplay/InventoryDisplay';
import authService from '../../services/authService';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock('../../services/authService');
const mockedAuthService = authService as jest.Mocked<typeof authService>;

describe('InventoryDisplay Component', () => {
  const itemId = 'item123';

  beforeEach(() => {
    mockedAuthService.isAuthenticated.mockReturnValue(true);
    mockedAuthService.getAccessToken.mockReturnValue('fake-token');
  });

  test('renders loading state initially', () => {
    render(<InventoryDisplay itemId={itemId} />);
    expect(screen.getByText(/Loading inventory/i)).toBeInTheDocument();
  });

  test('displays inventory data on success', async () => {
    const inventoryData = {
      itemId: 'item123',
      availableQuantity: 10,
      status: 'In Stock',
    };
    mockedAxios.get.mockResolvedValue({ data: inventoryData });

    render(<InventoryDisplay itemId={itemId} />);

    expect(await screen.findByText(/Available Quantity: 10/i)).toBeInTheDocument();
    expect(screen.getByText(/Status: In Stock/i)).toBeInTheDocument();
  });

  test('shows error on fetch failure', async () => {
    mockedAxios.get.mockRejectedValue(new Error('Network Error'));
    render(<InventoryDisplay itemId={itemId} />);
    expect(await screen.findByText(/An unknown error occurred/i)).toBeInTheDocument();
  });
});
