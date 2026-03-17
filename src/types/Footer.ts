export interface IFooterLink {
  id: number;
  title: string;
  description: string;
  href: string;
}

export interface IFooterPrivacyLink {
  id: number;
  content: string;
  href: string;
}

export interface ISocialNetwork {
  id: number;
  href: string;
  label: string;
  icon: React.ReactNode;
}
