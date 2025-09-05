import { render, screen } from '@testing-library/react';
import type { FieldErrors } from 'react-hook-form';

import { FormField } from './FormField';
import type { RegistrationFormInputs } from '@/schemas/registrationSchema';

const mockErrors = {
  testfield: { message: 'This field is required' },
} as FieldErrors<RegistrationFormInputs>;

const defaultProps = {
  label: 'Test Label',
  type: 'text',
  name: 'testfield' as keyof RegistrationFormInputs,
  placeholder: 'Enter text',
  errors: mockErrors,
};

describe('FormField Component', () => {
  it('should render the label and input field correctly', () => {
    render(<FormField {...defaultProps} />);

    const labelElement = screen.getByLabelText('Test Label');
    expect(labelElement).toBeInTheDocument();

    const inputElement = screen.getByPlaceholderText('Enter text');
    expect(inputElement).toBeInTheDocument();
    expect(inputElement).toHaveAttribute('type', 'text');
    expect(inputElement).toHaveAttribute('name', 'testfield');
  });

  it('should render the error message when an error is passed', () => {
    render(<FormField {...defaultProps} />);

    const errorMessage = screen.getByText('This field is required');
    expect(errorMessage).toBeInTheDocument();
  });

  it('should not render an error message when there is no error', () => {
    const noErrorProps = {
      ...defaultProps,
      errors: {
        testfield: { message: undefined },
      } as FieldErrors<RegistrationFormInputs>,
    };
    render(<FormField {...noErrorProps} />);

    expect(screen.queryByText('This field is required')).toBeNull();
  });
});
