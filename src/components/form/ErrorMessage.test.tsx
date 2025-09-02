import { render, screen } from '@testing-library/react';
import { describe, expect } from 'vitest';

import { ErrorMessage } from './ErrorMessage';

describe('ErrorMessage', () => {
  it('should render the error message correctly', () => {
    const testMessage = 'This is a test error message.';
    render(<ErrorMessage message={testMessage} />);

    const errorMessageElement = screen.getByText(testMessage);

    expect(errorMessageElement).toBeInTheDocument();
  });
});
