import { type FC } from 'react';

import type { IButton } from '@/types/Button';

export const Button: FC<IButton> = ({ type, className, onClick, label }) => (
  <button type={type} className={className} onClick={onClick}>
    {label}
  </button>
);
