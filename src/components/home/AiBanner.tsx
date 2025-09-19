import { Link } from 'react-router-dom';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';

export const AiBanner: FC = () => {
  const { t } = useTranslation();

  return (
    <p className="home-page__ai-text">
      {t('home.aiBannerText')}
      <Link to="/" className="home-page__ai-link">
        {t('home.aiBannerLink')}
      </Link>
    </p>
  );
};
