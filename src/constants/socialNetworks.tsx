import { FaInstagram, FaFacebook } from 'react-icons/fa';
import { CiTwitter, CiLinkedin, CiYoutube } from 'react-icons/ci';

interface SocialNetworkItem {
  id: number;
  href: string;
  icon: any;
}

export const SOCIAL_NETWORKS: SocialNetworkItem[] = [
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
