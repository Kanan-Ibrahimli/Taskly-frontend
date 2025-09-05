import { render, screen } from '@testing-library/react';
import { describe, test, expect, vi, beforeEach } from 'vitest';

import { FormRadio } from './FormRadio';
import type { IFormRadio } from '@/types/Form';

vi.mock('./ErrorMessage', () => ({
  ErrorMessage: vi.fn(({ message }) => (
    <div data-testid="mock-error-message">{message}</div>
  )),
}));

const mockRegister = vi.fn();
const mockOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
];

const defaultProps: IFormRadio = {
  label: 'Gender',
  name: 'gender',
  options: mockOptions,
  register: mockRegister,
  errors: {},
};

const renderFormRadio = () => {
  return render(<FormRadio {...defaultProps} />);
};

describe('FormRadio', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should render all radio buttons with their labels', () => {
    renderFormRadio();
    const radioElements = screen.getAllByRole('radio');
    expect(radioElements).toHaveLength(mockOptions.length);
    expect(screen.getByText('Male')).toBeInTheDocument();
    expect(screen.getByText('Female')).toBeInTheDocument();
  });

  test('should call the register function for each radio button', () => {
    renderFormRadio();
    expect(mockRegister).toHaveBeenCalledTimes(mockOptions.length);
    expect(mockRegister).toHaveBeenCalledWith('gender');
  });

  test('should display the error message when an error exists', () => {
    const errorMessage = 'Please select an option.';
    const mockErrors = {
      gender: {
        message: errorMessage,
        type: 'required',
      },
    };

    render(<FormRadio {...defaultProps} errors={mockErrors} />);

    const errorElement = screen.getByTestId('mock-error-message');

    expect(errorElement).toHaveTextContent(errorMessage);
    expect(errorElement).toBeInTheDocument();
  });

  test('should not display an error message when there are no errors', () => {
    renderFormRadio();
    const errorElement = screen.queryByTestId('mock-error-message');
    expect(errorElement).not.toBeInTheDocument();
  });
});
