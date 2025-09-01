import { fireEvent, render, screen } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';

import { Button } from './Button';

const renderButton = (props = {}) =>
  render(
    <Button type="button" className="mock-class" label="click me" {...props} />
  );

const getButton = () => screen.getByRole('button');

describe('Button', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders correct label and class', () => {
    renderButton();

    const button = getButton();

    expect(button).toBeInTheDocument();

    expect(button).toHaveClass('mock-class');

    expect(button).toHaveTextContent('click me');
  });

  test('fires onClick handler when clicked', () => {
    const handleClick = vi.fn();

    renderButton({ onClick: handleClick });

    const button = getButton();

    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('supports different button types', () => {
    renderButton({ type: 'submit' });

    const button = screen.getByRole('button');

    expect(button).toHaveAttribute('type', 'submit');
  });
});
