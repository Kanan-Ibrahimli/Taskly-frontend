export interface IButtonIcon {
  title: string;
  Icon: React.ElementType;
  className: string;
  isRight: boolean;
  to?: string;
  onClick?: () => void;
}
