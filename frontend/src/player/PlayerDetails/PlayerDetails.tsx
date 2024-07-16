import { Box } from '@/ui/Box';
import { Typography } from '@/ui/Typography';

interface Props {
  realName: string;
  playerName: string;
  asset: string;
}

export const PlayerDetails = ({ realName, playerName, asset }: Props) => {
  return (
    <Box pad="md" background="secondary" gap="md" aria-label="Player Details">
      <Typography variant="h3" aria-label={`Real Name: ${realName}`}>
        {realName}
      </Typography>
      <Typography variant="h3" aria-label={`Player Name: ${playerName}`}>
        {playerName}
      </Typography>
      <Typography variant="p" aria-label={`Asset: ${asset}`}>
        {asset}
      </Typography>
    </Box>
  );
};
