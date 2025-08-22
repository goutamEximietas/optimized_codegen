import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OrderSubmissionForm from '../src/components/OrderSubmissionForm';
import { AuthProvider } from '../src/components/AuthProvider';
import api from '../src/services/api';

jest.mock('../src/services/api');

describe('OrderSubmissionForm', () => {
  beforeEach(() => {
    api.post.mockClear();
  });

  function renderWithAuthProvider() {
    return render(
      <AuthProvider>
        <OrderSubmissionForm />
      </AuthProvider>
    );
  }

  test('renders form inputs and submit button', () => {
    renderWithAuthProvider();
    expect(screen.getByLabelText(/Item:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity:/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit order/i })).toBeInTheDocument();
  });

  test('validates empty item input', async () => {
    renderWithAuthProvider();
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '1' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Item is required');
  });

  test('validates quantity greater than zero', async () => {
    renderWithAuthProvider();
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Quantity must be greater than zero');
  });

  test('submits form successfully', async () => {
    api.post.mockResolvedValue({ data: { id: '12345' } });
    renderWithAuthProvider();
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(screen.getByRole('button')).toBeDisabled();
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/orders', { item: 'Test Item', quantity: 2 }));
    expect(await screen.findByRole('status')).toHaveTextContent('Order submitted successfully. Order ID: 12345');
  });

  test('handles API error response', async () => {
    api.post.mockRejectedValue({ response: { data: { message: 'Invalid order' } } });
    renderWithAuthProvider();
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(screen.getByRole('button')).toBeDisabled();
    expect(await screen.findByRole('alert')).toHaveTextContent('Error: Invalid order');
  });

  test('handles network error', async () => {
    api.post.mockRejectedValue({});
    renderWithAuthProvider();
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(screen.getByRole('button')).toBeDisabled();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network error or server not reachable');
  });
});
