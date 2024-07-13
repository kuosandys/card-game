import { usePlayersQuery } from './api/usePlayersQuery';
import { Player } from './types';

interface UsePlayersResult {
  data: Player[] | undefined;
  isLoading: boolean;
  error: Error | undefined;
}

export const usePlayers = (): UsePlayersResult => {
  return usePlayersQuery();
};
