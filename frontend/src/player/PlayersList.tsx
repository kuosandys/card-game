import { CardGrid } from '@/ui/CardGrid';
import { Typography } from '@/ui/Typography';

import { PlayerCard } from './PlayerCard';
import { PlayerControls } from './PlayerControls';
import { Player } from './types';
import { usePlayers } from './usePlayers';

interface Props {
  onSelectPlayer: (player: Player) => void;
  selectedPlayer: Player | null;
}

export const PlayersList = ({ selectedPlayer, onSelectPlayer }: Props) => {
  const { data, error, isLoading, sortPlayers, resetSort, currentSort } =
    usePlayers();

  return (
    <>
      <Typography variant="h2" id="player-list-title">
        Players
      </Typography>
      {isLoading ? (
        <Typography variant="p">Loading...</Typography>
      ) : error ? (
        <Typography variant="p">Unable to load players.</Typography>
      ) : data && data.length > 0 ? (
        <>
          <PlayerControls
            onResetSort={resetSort}
            onSort={sortPlayers}
            currentSort={currentSort}
          />
          <CardGrid
            items={data}
            renderItem={PlayerCard}
            getCardLabel={(player) => player.realName}
            selectedItems={selectedPlayer ? [selectedPlayer.id] : []}
            onClickCard={onSelectPlayer}
            aria-labelledby="player-list-title"
          />
        </>
      ) : (
        <Typography variant="p">No players found</Typography>
      )}
    </>
  );
};
