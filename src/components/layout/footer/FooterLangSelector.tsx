import { AiOutlineGlobal } from 'react-icons/ai';
import { useTranslation } from 'react-i18next';

import { LANGUAGE_CODES } from '@/constants/languages';

export const FooterLangSelector = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="footer__language-selector">
      <AiOutlineGlobal className="footer__language-logo" />
      <select
        name="select a language"
        id="language"
        className="footer__language-list"
        aria-label="Select a Language"
        value={i18n.language}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
      >
        {LANGUAGE_CODES.map((code) => (
          <option key={code} value={code}>
            {t(`footer.languages.${code}`)}
          </option>
        ))}
      </select>
    </div>
  );
};
