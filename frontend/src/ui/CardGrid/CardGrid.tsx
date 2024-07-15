import { Card } from './Card';
import styles from './CardGrid.module.css';

interface Props<T> extends React.HTMLAttributes<HTMLUListElement> {
  items: T[];
  getCardLabel: (item: T) => string;
  onClickCard: (item: T) => void;
  renderItem: (item: T) => React.ReactNode;
  selectedItems: string[];
}

export const CardGrid = <T extends { id: string }>({
  items,
  getCardLabel,
  renderItem,
  onClickCard,
  selectedItems,
  ...restProps
}: Props<T>) => {
  return (
    <ul className={styles.cardGrid} {...restProps}>
      {items.map((item) => (
        <li className={styles.cardItem} key={item.id}>
          <Card
            onClick={() => onClickCard(item)}
            isSelected={selectedItems.includes(item.id)}
            aria-label={getCardLabel(item)}
            title={getCardLabel(item)}
          >
            {renderItem(item)}
          </Card>
        </li>
      ))}
    </ul>
  );
};
