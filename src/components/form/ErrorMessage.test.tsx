import { render, screen } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { ErrorMessage } from './ErrorMessage';

describe('ErrorMessage', () => {
  test('should render the error message correctly with the correct CSS class', () => {
    const testMessage = 'This is a test error message.';
    render(<ErrorMessage message={testMessage} />);

    const errorMessageElement = screen.getByText(testMessage);

    expect(errorMessageElement).toBeInTheDocument();
    expect(errorMessageElement).toHaveClass('form__error');
  });
});
