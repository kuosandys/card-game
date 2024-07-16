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
      {items.map((item, index) => (
        <li
          className={styles.cardItem}
          key={item.id}
          style={{
            animationDelay: `${getAnimationDelay(index)}s`,
          }}
        >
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

function getAnimationDelay(index: number, columns: number = 3) {
  return (
    0.03 *
    (index -
      columns * Math.floor(index / columns) +
      Math.floor(index / columns))
  );
}
