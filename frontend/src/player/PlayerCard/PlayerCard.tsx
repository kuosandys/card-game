import { Typography } from '@/ui/Typography';

import styles from './PlayerCard.module.css';

interface Props {
  asset: string;
  playerName: string;
  realName: string;
}

export const PlayerCard = ({ asset, playerName, realName }: Props) => {
  return (
    <dl className={styles.dl}>
      <dt className={styles.dt}>Real Name</dt>
      <dd>
        <Typography variant="h3" noWrap>
          {realName}
        </Typography>
      </dd>
      <dt className={styles.dt}>Player Name</dt>
      <dd>
        <Typography variant="h4" noWrap>
          {playerName}
        </Typography>
      </dd>
      <dt className={styles.dt}>Asset</dt>
      <dd>
        <Typography variant="p" noWrap>
          {asset}
        </Typography>
      </dd>
    </dl>
  );
};
