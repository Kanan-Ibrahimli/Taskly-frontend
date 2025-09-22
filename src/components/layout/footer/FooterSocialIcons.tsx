import { Link } from 'react-router-dom';

import { SOCIAL_NETWORKS } from '@/constants/socialNetworks';

export const FooterSocialIcons = () => {
  return (
    <div className="footer__social-icons">
      {SOCIAL_NETWORKS.map(({ id, href, icon }) => (
        <Link key={id} to={href} className="footer__social-icon">
          {icon}
        </Link>
      ))}
    </div>
  );
};
