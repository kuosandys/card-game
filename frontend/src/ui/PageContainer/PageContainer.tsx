import styles from './PageContainer.module.css';

interface Props extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export const PageContainer = ({ children, ...restProps }: Props) => {
  return (
    <main className={styles.page} {...restProps}>
      {children}
    </main>
  );
};
