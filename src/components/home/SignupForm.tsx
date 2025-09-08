import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/constants/routes';

export const SignupForm: FC = () => {
  return (
    <form action="#" className="home-page__form-control">
      <label htmlFor="email" className="home-page__email-label">
        <span className="home-page__email-label-text">Email</span>
        <input
          type="email"
          id="email"
          placeholder="email"
          className="home-page__email-field"
          autoComplete="email"
        />
      </label>
      <button type="submit" className="home-page__signup-button">
        <Link to={ROUTES.REGISTER}>Sign up - it&apos;s free!</Link>
      </button>
    </form>
  );
};
