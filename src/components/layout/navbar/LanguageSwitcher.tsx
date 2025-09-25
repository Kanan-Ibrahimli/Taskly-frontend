import { useTranslation } from 'react-i18next';
import ReactCountryFlag from 'react-country-flag';

import { LANGUAGE_OPTIONS } from '@/constants/languages';
import { Button } from '@/components/buttons/Button';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <div className="navbar__lang-switcher-container">
      {LANGUAGE_OPTIONS.map(({ code, countryCode }) => (
        <Button
          key={code}
          type="button"
          className="navbar__lang-switcher"
          label={<ReactCountryFlag countryCode={countryCode} svg />}
          onClick={() => i18n.changeLanguage(code)}
        />
      ))}
    </div>
  );
};
