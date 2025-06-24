interface IFooterLink {
  id: number;
  title: string;
  description: string;
  href: string;
}

interface IFooterPrivacyLink {
  id: number;
  content: string;
  href: string;
}

export const FOOTER_LINKS: IFooterLink[] = [
  {
    id: 0,
    title: 'About Trello',
    description: `What's behind the board.`,
    href: '/',
  },
  {
    id: 1,
    title: 'Jobs',
    description: 'Learn about open roles on the Trello team.',
    href: '/',
  },
  {
    id: 2,
    title: 'Apps',
    description: 'Download the Trello App for your Desktop or Mobile devices.',
    href: '/',
  },
  {
    id: 3,
    title: 'Contact us',
    description: 'Need anything? Get in touch and we can help.',
    href: '/',
  },
];

export const FOOTER_PRIVACY_LINKS: IFooterPrivacyLink[] = [
  {
    id: 0,
    content: 'Your Privacy Choices',
    href: '/',
  },
  {
    id: 1,
    content: 'Privacy Policy',
    href: '/',
  },
  {
    id: 2,
    content: 'Terms',
    href: '/',
  },
];
