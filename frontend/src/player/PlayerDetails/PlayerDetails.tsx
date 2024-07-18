import { Box } from '@/ui/Box';
import { Button } from '@/ui/Button';
import { Checkmark, Loading } from '@/ui/Icons';
import { Typography } from '@/ui/Typography';

import { usePlayerSubmit } from '../api/usePlayerSubmit';
import styles from './PlayerDetails.module.css';
import { PlayerField } from './PlayerField';
import { isFormDataValid } from './formUtils';

interface Props {
  realName: string;
  playerName: string;
  asset: string;
  id: string;
}

export const PlayerDetails = ({ realName, playerName, asset, id }: Props) => {
  const { submitPlayer, isLoading, data, error } = usePlayerSubmit();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO get actual form data from event target
    const formData = { realName, playerName, asset, id };
    if (isFormDataValid(formData)) {
      submitPlayer(formData);
    }
  };

  return (
    <Box pad="lg" background="secondary" gap="md" className={styles.container}>
      <form
        className={styles.form}
        aria-label="Player Details"
        onSubmit={handleSubmit}
      >
        <Box direction="column" gap="md" align="stretch">
          <input type="hidden" name="id" value={id} />
          <PlayerField label="Real Name" value={realName} />
          <PlayerField label="Player Name" value={playerName} />
          <PlayerField label="Asset" value={asset} />
        </Box>
        <Box direction="row" gap="lg" align="center">
          <Button disabled={isLoading} type="submit">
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
