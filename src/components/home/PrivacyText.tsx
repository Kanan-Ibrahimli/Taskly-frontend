import { Link } from 'react-router-dom';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';

export const PrivacyText: FC = () => {
  const { t } = useTranslation();
  return (
    <p className="home-page__privacy-text">
      {t('home.privacyText')}
      <Link to="/" className="home-page__privacy-link">
        {t('home.privacyPolicy')}
      </Link>
    </p>
  );
};
