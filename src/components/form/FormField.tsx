import { type FC } from 'react';

import type { IFormField } from '@/types/Form';
import { ErrorMessage } from './ErrorMessage';

export const FormField: FC<IFormField> = ({ label, type, errors, ...rest }) => (
  <div className="form__field">
    <label htmlFor={rest.name} className="form__label">
      {label}
    </label>

    <input id={rest.name} {...rest} type={type} className="form__control" />

    {errors[rest.name]?.message && (
      <ErrorMessage message={errors[rest.name]?.message} />
    )}
  </div>
);
