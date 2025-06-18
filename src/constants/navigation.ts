interface NavLinkItem {
  id: number;
  title: string;
  href?: string;
  props?: any;
}

export const NAV_LINKS: NavLinkItem[] = [
  {
    title: 'Features',
    id: 0,
    props: {
      links: [
        {
          id: 0,
          href: '/',
          title: 'sublink title',
          subTitle: '',
        },
        {
          id: 0,
          href: '/',
          title: 'sublink title',
          subTitle: '',
        },
      ],
    },
  },
  {
    title: 'Solutions',
    id: 1,
    props: {
      links: [
        {
          id: 0,
          href: '/',
          title: 'sublink title',
          subTitle: '',
        },
        {
          id: 0,
          href: '/',
          title: 'sublink title',
          subTitle: '',
        },
      ],
    },
  },
  {
    title: 'Plans',
    id: 2,
    props: {
      links: [
        {
          id: 0,
          href: '/',
          title: 'sublink title',
          subTitle: '',
        },
        {
          id: 0,
          href: '/',
          title: 'sublink title',
          subTitle: '',
        },
      ],
    },
  },
  {
    title: 'Pricing',
    id: 3,
    href: '/',
  },
  {
    title: 'Resources',
    id: 4,
    props: {
      links: [
        {
          id: 0,
          href: '/',
          title: 'sublink title',
          subTitle: '',
        },
        {
          id: 0,
          href: '/',
          title: 'sublink title',
          subTitle: '',
        },
      ],
    },
  },
];
