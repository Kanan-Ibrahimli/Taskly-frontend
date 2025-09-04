import { useState, useRef, useEffect, type FC } from 'react';
import { TiDelete } from 'react-icons/ti';

import type { ISearchField } from '@/types/Form';
import { ErrorMessage } from './ErrorMessage';
import { Button } from '../buttons/Button';

export const SearchField: FC<ISearchField> = ({
  label,
  errors,
  options,
  setValue,
  ...rest
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setIsDropdownOpen(true);
  };

  const handleSelect = (option: string) => {
    setSearchTerm(option);
    setValue(rest.name, option, { shouldValidate: true });
    setIsDropdownOpen(false);
  };

  const handleButtonClick = () => {
    setSearchTerm('');
    setValue(rest.name, '');
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm.length >= 2) {
        const filtered = options.filter((option) =>
          option.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredOptions(filtered);
      } else {
        setFilteredOptions([]);
      }
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, options]);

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
        value={searchTerm}
        onChange={handleChange}
      />
      {isDropdownOpen && !!filteredOptions.length && (
        <ul className="form__dropdown--list dropdown-countries">
          {filteredOptions.map((option) => (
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
      {searchTerm && (
        <Button
          type="button"
          className="form__delete"
          label={<TiDelete />}
          onClick={handleButtonClick}
        />
      )}
      {errors[rest.name]?.message && (
        <ErrorMessage message={errors[rest.name]?.message} />
      )}
    </div>
  );
};
