import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';

import { ButtonIcon } from './ButtonIcon';
import type { IButtonIcon } from '@/types/ButtonIcon';

const mockIcon = () => <svg data-testid="mock-icon" />;

const getButton = () => screen.getByRole('button');

const renderComponent = (props: Partial<IButtonIcon> = {}) => {
  const defaultProps: IButtonIcon = {
    title: 'Test Title',
    Icon: mockIcon,
    className: 'test-class',
    isRight: true,
  };
  return render(
    <BrowserRouter>
      <ButtonIcon {...defaultProps} {...props} />
    </BrowserRouter>
  );
};

describe('ButtonIcon', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should render a button element', () => {
    renderComponent();
    const buttonElement = getButton();

    expect(buttonElement).toBeInTheDocument();
  });

  test('should render a link element when to prop is present', () => {
    renderComponent({ to: '/home' });
    const linkElement = screen.getByRole('link');

    expect(linkElement).toBeInTheDocument();
    expect(linkElement).toHaveAttribute('href', '/home');
  });

  test('should fire onClick handler when clicked', () => {
    const handleClick = vi.fn();
    renderComponent({ onClick: handleClick });
    const buttonElement = getButton();
    fireEvent.click(buttonElement);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('should display the title and icon', () => {
    renderComponent();
    const buttonElement = getButton();
    const iconElement = screen.getByTestId('mock-icon');

    expect(buttonElement).toHaveTextContent('Test Title');
    expect(iconElement).toBeInTheDocument();
  });

  test('should apply "reverse-order" class if isRight is false', () => {
    renderComponent({ isRight: false });
    const buttonElement = getButton();

    expect(buttonElement).toHaveClass('reverse-order');
  });

  test('should not apply "reverse-order" class if isRight is true', () => {
    renderComponent({ isRight: true });
    const buttonElement = getButton();

    expect(buttonElement).not.toHaveClass('reverse-order');
  });
});
