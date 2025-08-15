import type { IButton } from '@/types/Button';
import { type FC } from 'react';

export const Button: FC<IButton> = ({ type, className, onClick, label }) => (
  <button type={type} className={className} onClick={onClick}>
    {label}
  </button>
);
