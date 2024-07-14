import styles from './Card.module.css';

export interface Props extends React.HTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  isSelected?: boolean;
  onClick?: () => void;
}

export const Card = ({
  onClick,
  children,
  isSelected,
  ...restProps
}: Props) => {
  const className = [styles.card, isSelected ? styles.selected : ''].join(' ');

  return (
    <button onClick={onClick} className={className} {...restProps}>
      {children}
    </button>
  );
};
