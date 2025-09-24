import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { InputField } from './InputField';

describe('InputField', () => {
  test('renders label', () => {
    render(<InputField label="Username" />);
    expect(screen.getByText('Username')).toBeInTheDocument();
  });

  test('renders helper text', () => {
    render(<InputField helperText="Helper info" />);
    expect(screen.getByText('Helper info')).toBeInTheDocument();
  });

  test('renders error message when invalid', () => {
    render(<InputField invalid errorMessage="Required" />);
    expect(screen.getByText('Required')).toBeInTheDocument();
  });

  test('calls onChange when typing', () => {
    const handleChange = jest.fn();
    render(<InputField onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Hello' } });
    expect(handleChange).toHaveBeenCalled();
  });
});
