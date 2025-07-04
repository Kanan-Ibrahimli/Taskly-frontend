import { useEffect, useRef, useState } from 'react';
import type { FC } from 'react';

import type { ISelectField } from '@/types/Form';
import { ErrorMessage } from './ErrorMessage';

export const SelectField: FC<ISelectField> = ({
  label,
  errors,
  options,
  ...rest
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('');

  const inputRef = useRef<HTMLInputElement | null>(null);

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

  const handleInputClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleSelect = (language: string) => {
    setSelectedLanguage(language);
    setIsDropdownOpen(false);
  };

  return (
    <div className="form__field" ref={inputRef}>
      <label htmlFor={rest.name} className="form__label">
        {label}
      </label>
      <input
        type="text"
        className="form__control"
        value={selectedLanguage}
        onClick={handleInputClick}
        {...rest}
      />
      {isDropdownOpen && (
        <ul className="form__dropdown--list">
          {options.map((option) => (
            <li key={option} className="form__dropdown--item">
              <button
                type="button"
                className="form__dropdown--button"
                onClick={() => handleSelect(option)}
              >
                {option}
              </button>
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
