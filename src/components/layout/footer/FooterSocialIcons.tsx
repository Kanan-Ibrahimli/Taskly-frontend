import { Link } from 'react-router-dom';

import { SOCIAL_NETWORKS } from '@/constants/socialNetworks';

export const FooterSocialIcons = () => (
  <div className="footer__social-icons">
    {SOCIAL_NETWORKS.map(({ id, href, icon, label }) => (
      <Link
        key={id}
        to={href}
        className="footer__social-icon"
        aria-label={`Visit our ${label} page`}
      >
        {icon}
      </Link>
    ))}
  </div>
);
