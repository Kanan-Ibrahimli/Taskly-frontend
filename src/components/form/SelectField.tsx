import { useState, useRef, useEffect } from 'react';
import type { FC } from 'react';

import type { ISelectField } from '@/types/Form';
import { ErrorMessage } from './ErrorMessage';
import { Button } from '../buttons/Button';

export const SelectField: FC<ISelectField> = ({
  label,
  errors,
  options,
  setValue,
  ...rest
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState('');

  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleInputClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    setValue(rest.name, option, { shouldValidate: true });
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [inputRef]);

  return (
    <div className="form__field" ref={inputRef}>
      <label htmlFor={rest.name} className="form__label">
        {label}
      </label>
      <input
        id={rest.name}
        type="text"
        className="form__control"
        {...rest}
        value={selectedOption}
        onClick={handleInputClick}
      />
      {isDropdownOpen && (
        <ul className="form__dropdown--list">
          {options.map((option) => (
            <li key={option} className="form__dropdown--item">
              <Button
                type="button"
                className="form__dropdown--button"
                label={option}
                onClick={() => handleSelect(option)}
              />
            </li>
          ))}
        </ul>
      )}
      {errors[rest.name]?.message && (
        <ErrorMessage message={errors[rest.name]?.message} />
      )}
    </div>
  );
};
