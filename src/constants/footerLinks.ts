interface FooterLinkItem {
  id: number;
  title: string;
  description: string;
  href: string;
}

export const FOOTER_LINKS: FooterLinkItem[] = [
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
