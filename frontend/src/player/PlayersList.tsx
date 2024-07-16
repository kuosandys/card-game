import { Typography } from '@/ui/Typography';

import { PlayerControls } from './PlayerControls';
import { PlayerListContent } from './PlayerListContent';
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
      {data && (
        <PlayerControls
          onResetSort={resetSort}
          onSort={sortPlayers}
          currentSort={currentSort}
        />
      )}
      <PlayerListContent
        isLoading={isLoading}
        error={error}
        data={data}
        onSelectPlayer={onSelectPlayer}
        selectedPlayer={selectedPlayer}
      />
    </>
  );
};
