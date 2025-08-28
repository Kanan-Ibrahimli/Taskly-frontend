import type { FC } from 'react';

import '@/styles/error.scss';

export const TitleErrorMessage: FC = () => (
  <p className="error-message">Title cannot be empty!</p>
);
