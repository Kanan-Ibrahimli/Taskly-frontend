export type ButtonType = 'button' | 'submit' | 'reset' | undefined;

export interface IButton {
  type: ButtonType;
  className: string;
  label: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}
