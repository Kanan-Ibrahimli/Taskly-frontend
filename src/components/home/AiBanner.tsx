import { Link } from 'react-router-dom';
import type { FC } from 'react';

export const AiBanner: FC = () => {
  return (
    <p className="home-page__ai-text">
      Accelerate your teams&apos; work with Atlassian Intelligence (AI) features
      🤖 now available for all Premium and Enterprise!
      <Link to="/" className="home-page__ai-link">
        Learn more.
      </Link>
    </p>
  );
};
