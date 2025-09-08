<<<<<<< HEAD
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
=======
import { Link } from 'react-router-dom';
import type { FC } from 'react';
>>>>>>> 57aa41b (make decomposition in home component for better testing)

import { ROUTES } from '@/constants/routes';

export const SignupForm: FC = () => {
  const { t } = useTranslation();
  return (
    <form action="#" className="home-page__form-control">
      <label htmlFor="email" className="home-page__email-label">
        <span className="home-page__email-label-text">
          {t('home.formEmail')}
        </span>
        <input
          type="email"
          id="email"
          placeholder={t('common.email')}
          className="home-page__email-field"
          autoComplete="email"
        />
      </label>
      <button type="submit" className="home-page__signup-button">
<<<<<<< HEAD
        <Link to={ROUTES.REGISTER}>{t('common.signUp')}</Link>
=======
        <Link to={ROUTES.REGISTER}>Sign up - it&apos;s free!</Link>
>>>>>>> 57aa41b (make decomposition in home component for better testing)
      </button>
    </form>
  );
};
