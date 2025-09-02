import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, vi } from 'vitest';

import { Button } from './Button';

const renderButton = (props = {}) =>
  render(
    <Button type="button" className="mock-class" label="click me" {...props} />
  );

describe('Button', () => {
  it('renders correct label and class', () => {
    renderButton();
    const button = screen.getByRole('button', { name: /click me/i });

    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('mock-class');
    expect(button).toHaveTextContent('click me');
  });

  it('fires onClick handler when clicked', () => {
    const handleClick = vi.fn();
    renderButton({ onClick: handleClick });
    const button = screen.getByRole('button', { name: /click me/i });

    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('supports different button types', () => {
    renderButton({ type: 'submit' });
    const button = screen.getByRole('button');

    expect(button).toHaveAttribute('type', 'submit');
  });
});
