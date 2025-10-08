import { FaInstagram, FaFacebook } from 'react-icons/fa';
import { CiTwitter, CiLinkedin, CiYoutube } from 'react-icons/ci';

import type { ISocialNetwork } from '@/types/Footer';

export const SOCIAL_NETWORKS: ISocialNetwork[] = [
  {
    id: 0,
    href: '/',
    icon: <FaInstagram />,
    label: 'Instagram',
  },
  {
    id: 1,
    href: '/',
    icon: <FaFacebook />,
    label: 'Facebook',
  },
  {
    id: 2,
    href: '/',
    icon: <CiTwitter />,
    label: 'Twitter',
  },
  {
    id: 3,
    href: '/',
    icon: <CiLinkedin />,
    label: 'Linkedin',
  },
  {
    id: 4,
    href: '/',
    icon: <CiYoutube />,
    label: 'Youtube',
  },
];
