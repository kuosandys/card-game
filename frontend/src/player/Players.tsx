import { useRef, useState } from 'react';

import { Box } from '@/ui/Box';
import { useClickOutside } from '@/ui/hooks/useClickOutside';

import { PlayerDetails } from './PlayerDetails';
import { PlayersList } from './PlayersList';
import { Player } from './types';

export const Players = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const playerListRef = useRef<HTMLDivElement>(null);
  useClickOutside(playerListRef, () => {
    setSelectedPlayer(null);
  });

  const handlePlayerSelect = (player: Player) => {
    setSelectedPlayer(player);
  };

  return (
    <Box direction="column" gap="lg" align="stretch" ref={playerListRef}>
      {selectedPlayer && <PlayerDetails {...selectedPlayer} />}
      <PlayersList
        onSelectPlayer={handlePlayerSelect}
        selectedPlayer={selectedPlayer}
      />
    </Box>
  );
};
