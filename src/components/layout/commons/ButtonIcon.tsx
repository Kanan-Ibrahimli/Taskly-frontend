import type { FC } from 'react';
import { Link } from 'react-router-dom';

interface IButtonIcon {
  title: string;
  Icon: React.ElementType;
  className: string;
  isRight: boolean;
  to?: string;
  size?: number;
  onClick?: () => void;
}

export const ButtonIcon: FC<IButtonIcon> = ({
  title,
  Icon,
  className,
  isRight,
  to,
  onClick,
  size,
}) => {
  const classNameString = `${className} ${isRight ? '' : 'reverse-order'}`;

  if (to) {
    return (
      <Link to={to} className={classNameString}>
        {title}
        {Icon && <Icon />}
      </Link>
    );
  }

  return (
    <button type="button" className={classNameString} onClick={onClick}>
      {title}
      {Icon && <Icon size={size} />}
    </button>
  );
};
