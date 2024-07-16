import { useQuery } from '@/api';

import type { Player } from '../types';

export const GET_PLAYERS = `
  query GetPlayers {
    players {
      id
      realName
      playerName
      asset
    }
  }
`;

export const usePlayersQuery = () => {
  const { data, isLoading, error } = useQuery<{ players: Player[] }>(
    GET_PLAYERS
  );

  return {
    data: data?.players,
    isLoading,
    error,
  };
};
