export interface INavbar {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export interface INavLink {
  id: number;
  title: string;
  props: {
    links: ILink[];
  };
}

export interface ILink {
  id: number;
  href: string;
  title: string;
  subTitle: string;
}
