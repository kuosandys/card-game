import { useState } from 'react';

import { PlayersQueryOptions, usePlayersQuery } from './api/usePlayersQuery';
import { Player } from './types';

interface UsePlayersResult {
  currentSort: PlayersQueryOptions;
  data: Player[] | undefined;
  isLoading: boolean;
  error: Error | undefined;
  resetSort: () => void;
  sortPlayers: (options: PlayersQueryOptions) => void;
}

export const usePlayers = (): UsePlayersResult => {
  const [sort, setSort] = useState<PlayersQueryOptions>({});

  const { data, isLoading, error } = usePlayersQuery(sort);

  const sortPlayers = (options: PlayersQueryOptions) => setSort(options);

  const resetSort = () => setSort({});

  return {
    data,
    isLoading,
    error,
    sortPlayers,
    resetSort,
    currentSort: sort,
  };
};
