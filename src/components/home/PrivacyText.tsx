import { Link } from 'react-router-dom';
import type { FC } from 'react';

export const PrivacyText: FC = () => {
  return (
    <p className="home-page__privacy-text">
      By entering my email, I acknowledge the
      <Link to="/" className="home-page__privacy-link">
        Atlassian Privacy Policy
      </Link>
    </p>
  );
};
