import styles from './Typography.module.css';

interface Props extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'helper';
  noWrap?: boolean;
}

export const Typography = ({
  children,
  variant,
  noWrap,
  ...restProps
}: Props) => {
  const classes = [styles.text, noWrap && styles.noWrap, styles[variant]]
    .filter(Boolean)
    .join(' ');

  const Component = variant === 'p' || variant === 'helper' ? 'p' : variant;

  return (
    <Component className={classes} {...restProps}>
      {children}
    </Component>
  );
};
