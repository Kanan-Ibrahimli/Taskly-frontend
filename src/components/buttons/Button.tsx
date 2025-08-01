import type { IButton } from '@/types/button';
import { type FC } from 'react';

export const Button: FC<IButton> = ({ onClick, className, label, type }) => (
  <button type={type} onClick={onClick} className={className}>
    {label}
  </button>
);
