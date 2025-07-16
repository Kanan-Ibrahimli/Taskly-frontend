import { Fragment, type FC } from 'react';

import type { IFormRadio } from '@/types/Form';
import { ErrorMessage } from './ErrorMessage';

export const FormRadio: FC<IFormRadio> = ({
  label,
  name,
  options,
  register,
  errors,
}) => (
  <fieldset className="form__field fieldset">
    <legend className="form__legend">
      <label htmlFor="name">{label}</label>
    </legend>
    <div className="form__radio--group">
      {options.map((option) => (
        <Fragment key={option.value}>
          <input
            id={name}
            className="form__radio"
            type="radio"
            value={option.value}
            {...register(name)}
          />
          <label htmlFor="name" className="form__label gender-label">
            {option.label}
          </label>
        </Fragment>
      ))}
    </div>
    {errors[name]?.message && <ErrorMessage message={errors[name]?.message} />}
  </fieldset>
);
