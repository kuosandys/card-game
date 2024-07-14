import styles from './CardGrid.module.css';

interface Props<T> {
  items: T[];
  onClickCard: (item: T) => void;
  renderItem: (
    item: T & { onClick: () => void; isSelected: boolean }
  ) => React.ReactNode;
  selectedItems: string[];
}

export const CardGrid = <T extends { id: string }>({
  items,
  renderItem,
  onClickCard,
  selectedItems,
}: Props<T>) => {
  return (
    <ul className={styles.cardGrid}>
      {items.map((item) => (
        <li className={styles.cardItem} key={item.id}>
          {renderItem({
            ...item,
            onClick: () => onClickCard(item),
            isSelected: selectedItems.includes(item.id),
          })}
        </li>
      ))}
    </ul>
  );
};
