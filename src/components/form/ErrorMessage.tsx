import type { FC } from 'react';

import type { IErrorMessage } from '@/types/Form';

export const ErrorMessage: FC<IErrorMessage> = ({ message }) => (
  <p className="form__error">{message}</p>
);
