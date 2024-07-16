import { useRef, useState } from 'react';

import { useClickOutside } from '@/hooks/useClickOutside';
import { Box } from '@/ui/Box';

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
      {selectedPlayer && (
        <PlayerDetails
          realName={selectedPlayer.realName}
          playerName={selectedPlayer.playerName}
          asset={selectedPlayer.asset}
        />
      )}
      <PlayersList
        onSelectPlayer={handlePlayerSelect}
        selectedPlayer={selectedPlayer}
      />
    </Box>
  );
};
