import styles from './Button.module.css';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  isActive?: boolean;
}

export const Button = ({
  children,
  variant = 'primary',
  isActive = false,
  ...restProps
}: Props) => {
  const classNames = [
    styles[variant],
    isActive ? styles[`${variant}-selected`] : '',
  ].join(' ');

  return (
    <button className={classNames} {...restProps}>
      {children}
    </button>
  );
};
