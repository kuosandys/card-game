import { Typography } from '@/ui/Typography';

import styles from './PlayerDetails.module.css';

export const PlayerField = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <div className={styles.fieldGroup}>
    <Typography variant="p" id={label}>
      {label}:
    </Typography>
    <Typography variant="p" aria-labelledby={label} className={styles.value}>
      {value}
    </Typography>
    <input type="hidden" name={label} value={value} />
  </div>
);
