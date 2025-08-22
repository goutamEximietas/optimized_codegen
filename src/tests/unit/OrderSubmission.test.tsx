import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderSubmission from '../../components/OrderSubmission/OrderSubmission';
import authService from '../../services/authService';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock('../../services/authService');
const mockedAuthService = authService as jest.Mocked<typeof authService>;

describe('OrderSubmission Component', () => {
  beforeEach(() => {
    mockedAuthService.isAuthenticated.mockReturnValue(true);
    mockedAuthService.getAccessToken.mockReturnValue('fake-token');
  });

  test('renders form inputs', () => {
    render(<OrderSubmission />);
    expect(screen.getByLabelText(/Item ID/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Customer Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Address/i)).toBeInTheDocument();
  });

  test('validates form and shows errors', async () => {
    render(<OrderSubmission />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '0' } });
    fireEvent.change(screen.getByLabelText(/Customer Name/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: '' } });
    fireEvent.click(screen.getByText(/Submit Order/i));

    expect(await screen.findByText(/Item ID is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/Quantity must be greater than zero/i)).toBeInTheDocument();
    expect(await screen.findByText(/Customer name is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/Address is required/i)).toBeInTheDocument();
  });

  test('submits form successfully', async () => {
    mockedAxios.post.mockResolvedValue({});
    render(<OrderSubmission />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/Customer Name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: '123 Main St' } });
    fireEvent.click(screen.getByText(/Submit Order/i));

    expect(await screen.findByText(/Order submitted successfully/i)).toBeInTheDocument();
  });

  test('shows error on submission failure', async () => {
    mockedAxios.post.mockRejectedValue(new Error('Network Error'));
    render(<OrderSubmission />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/Customer Name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: '123 Main St' } });
    fireEvent.click(screen.getByText(/Submit Order/i));

    expect(await screen.findByText(/An unknown error occurred/i)).toBeInTheDocument();
  });
});
