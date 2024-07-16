import { Query, QueryPlayersArgs, useQuery } from '@/api';
import { SortOrder } from '@/api/gql/graphql';

import { Player } from '../types';

export const GET_PLAYERS = `
  query GetPlayers($sort: PlayerSortInput) {
    players(sort: $sort) {
      id
      realName
      playerName
      asset
    }
  }
`;

export interface PlayersQueryOptions {
  sortBy?: keyof Player;
  sortOrder?: 'ASC' | 'DESC';
}

const mapToSortOrder = (sortOrder: 'ASC' | 'DESC'): SortOrder => {
  return sortOrder === 'ASC' ? SortOrder.Asc : SortOrder.Desc;
};

export const usePlayersQuery = ({
  sortBy,
  sortOrder,
}: PlayersQueryOptions = {}): {
  data: Player[] | undefined;
  isLoading: boolean;
  error: Error | undefined;
} => {
  const { data, isLoading, error } = useQuery<Query, QueryPlayersArgs>(
    GET_PLAYERS,
    {
      sort: {
        sortBy,
        sortOrder: sortOrder ? mapToSortOrder(sortOrder) : undefined,
      },
    }
  );

  return {
    data: data?.players,
    isLoading,
    error,
  };
};
