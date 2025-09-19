import type { IFooterLink, IFooterPrivacyLink } from '@/types/Footer';

export const FOOTER_LINKS: IFooterLink[] = [
  {
    id: 0,
    title: 'footer.links.aboutTitle',
    description: 'footer.links.aboutDescription',
    href: '/',
  },
  {
    id: 1,
    title: 'footer.links.jobsTitle',
    description: 'footer.links.jobsDescription',
    href: '/',
  },
  {
    id: 2,
    title: 'footer.links.appsTitle',
    description: 'footer.links.appsDescription',
    href: '/',
  },
  {
    id: 3,
    title: 'footer.links.contactTitle',
    description: 'footer.links.contactDescription',
    href: '/',
  },
];

export const FOOTER_PRIVACY_LINKS: IFooterPrivacyLink[] = [
  {
    id: 0,
    content: 'footer.privacy.choices',
    href: '/',
  },
  {
    id: 1,
    content: 'footer.privacy.policy',
    href: '/',
  },
  {
    id: 2,
    content: 'footer.privacy.terms',
    href: '/',
  },
];
