// Unit tests for frontend components using Jest

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskComponent from '../../src/components/TaskComponent';

describe('TaskComponent', () => {
  test('renders task title and description', () => {
    const task = { title: 'Test Task', description: 'Task description' };
    render(<TaskComponent task={task} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Task description')).toBeInTheDocument();
  });

  test('calls onComplete when complete button is clicked', () => {
    const task = { title: 'Test Task', description: 'Task description' };
    const onComplete = jest.fn();
    render(<TaskComponent task={task} onComplete={onComplete} />);
    fireEvent.click(screen.getByText('Complete'));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
