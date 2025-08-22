import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import OfflineOrderSubmissionForm from '../src/components/OfflineOrderSubmissionForm';

describe('OfflineOrderSubmissionForm', () => {
  test('renders form inputs and submit button', () => {
    render(<OfflineOrderSubmissionForm />);
    expect(screen.getByLabelText(/Item:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity:/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit order/i })).toBeInTheDocument();
  });

  test('validates empty item input', () => {
    render(<OfflineOrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '1' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Item is required');
  });

  test('validates quantity greater than zero', () => {
    render(<OfflineOrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Quantity must be greater than zero');
  });

  test('saves order offline when offline', () => {
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    render(<OfflineOrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Order saved offline and will sync when online.');
  });

  test('shows error if online submission attempted', () => {
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
    render(<OfflineOrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Online submission not implemented in this component.');
  });
});
