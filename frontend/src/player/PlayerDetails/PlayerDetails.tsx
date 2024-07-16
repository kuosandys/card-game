import { Box } from '@/ui/Box';
import { Button } from '@/ui/Button';
import { Checkmark, Loading } from '@/ui/Icons';
import { Typography } from '@/ui/Typography';

import { usePlayerSubmit } from '../api/usePlayerSubmit';
import styles from './PlayerDetails.module.css';

interface Props {
  realName: string;
  playerName: string;
  asset: string;
  id: string;
}

export const PlayerDetails = ({ realName, playerName, asset, id }: Props) => {
  const { submitPlayer, isLoading, data, error } = usePlayerSubmit();

  return (
    <Box
      pad="lg"
      background="secondary"
      gap="md"
      aria-label="Player Details"
      className={styles.container}
    >
      <form className={styles.form}>
        <Box direction="column" gap="md">
          <label htmlFor="realName" className={styles.label}>
            <Typography variant="p">Real Name:</Typography>
            <input
              type="text"
              id="realName"
              name="realName"
              value={realName}
              readOnly
              className={styles.input}
              aria-label="Real Name"
            />
          </label>
          <label htmlFor="playerName" className={styles.label}>
            <Typography variant="p">Player Name:</Typography>
            <input
              type="text"
              id="playerName"
              name="playerName"
              value={playerName}
              readOnly
              className={styles.input}
              aria-label="Player Name"
            />
          </label>
          <label htmlFor="asset" className={styles.label}>
            <Typography variant="p">Asset:</Typography>
            <input
              type="text"
              id="asset"
              name="asset"
              value={asset}
              readOnly
              className={styles.input}
              aria-label="Asset"
            />
          </label>
        </Box>
        <Box direction="row" gap="lg" align="center">
          <Button
            onClick={() => submitPlayer({ realName, playerName, asset, id })}
            disabled={isLoading}
            type="button"
          >
            Submit
          </Button>
          {isLoading ? (
            <Loading ariaLabel="Submitting player" />
          ) : error ? (
            <Typography variant="helper">
              Unable to submit player, please try again later.
            </Typography>
          ) : (
            data?.id === id && (
              <Box direction="row" align="center">
                <Checkmark ariaHidden={true} />
                <Typography variant="helper">Submitted</Typography>
              </Box>
            )
          )}
        </Box>
      </form>
    </Box>
  );
};
