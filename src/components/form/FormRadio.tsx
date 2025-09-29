import { Fragment, type FC } from 'react';

import type { IFormRadio } from '@/types/Form';
import { ErrorMessage } from './ErrorMessage';

export const FormRadio: FC<IFormRadio> = ({
  label,
  options,
  errors,
  ...rest
}) => (
  <fieldset className="form__field fieldset">
    <legend className="form__legend">{label}</legend>
    <div className="form__radio--group">
      {options.map((option) => (
        <Fragment key={option.value}>
          <input
            id={option.value}
            className="form__radio"
            type="radio"
            value={option.value}
            {...rest}
          />
          <label className="form__label gender-label" htmlFor={option.value}>
            {option.label}
          </label>
        </Fragment>
      ))}
    </div>
    {errors[rest.name]?.message && (
      <ErrorMessage message={errors[rest.name]?.message} />
    )}
  </fieldset>
);
