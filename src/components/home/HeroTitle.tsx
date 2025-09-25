import type { FC } from 'react';
import { useTranslation } from 'react-i18next';

export const HeroTitle: FC = () => {
  const { t } = useTranslation();
  return (
    <>
      <h1 className="home-page__title">{t('home.heroTitle')}</h1>
      <p className="home-page__subtitle">{t('home.heroSubtitle')}</p>
    </>
  );
};
