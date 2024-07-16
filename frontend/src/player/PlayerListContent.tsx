import { Box } from '@/ui/Box';
import { CardGrid } from '@/ui/CardGrid';
import { Loading } from '@/ui/Icons';
import { Typography } from '@/ui/Typography';

import { PlayerCard } from './PlayerCard';
import { Player } from './types';

interface Props {
  isLoading: boolean;
  error: Error | undefined;
  data: Player[] | undefined;
  onSelectPlayer: (player: Player) => void;
  selectedPlayer: Player | null;
}

export const PlayerListContent = ({
  isLoading,
  error,
  data,
  onSelectPlayer,
  selectedPlayer,
}: Props) => {
  if (isLoading) {
    return (
      <Box justify="center" pad="lg">
        <Loading ariaLabel="Loading players" />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography variant="helper" role="alert">
        Unable to load players, please try again later.
      </Typography>
    );
  }

  if (!data || data.length === 0) {
    return <Typography variant="helper">No players found</Typography>;
  }

  return (
    <CardGrid
      items={data}
      renderItem={PlayerCard}
      getCardLabel={(player) => player.realName}
      selectedItems={selectedPlayer ? [selectedPlayer.id] : []}
      onClickCard={onSelectPlayer}
      aria-labelledby="player-list-title"
    />
  );
};
