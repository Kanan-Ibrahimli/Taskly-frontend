import { FaInstagram, FaFacebook } from 'react-icons/fa';
import { CiTwitter, CiLinkedin, CiYoutube } from 'react-icons/ci';

import type { ISocialNetwork } from '@/types/Footer';

export const SOCIAL_NETWORKS: ISocialNetwork[] = [
  {
    id: 0,
    href: '/',
    icon: <FaInstagram />,
  },
  {
    id: 1,
    href: '/',
    icon: <FaFacebook />,
  },
  {
    id: 2,
    href: '/',
    icon: <CiTwitter />,
  },
  {
    id: 3,
    href: '/',
    icon: <CiLinkedin />,
  },
  {
    id: 4,
    href: '/',
    icon: <CiYoutube />,
  },
];
