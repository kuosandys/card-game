import { gql, useQuery as useApolloQuery } from '@apollo/client';
import { useContext } from 'react';

import { ApiContext } from './ApiProvider';

export const useQuery = <
  Data,
  Variables extends Record<string, unknown> = Record<string, never>,
>(
  query: string,
  variables?: Variables
): { data: Data | undefined; isLoading: boolean; error: Error | undefined } => {
  const apiContext = useContext(ApiContext);
  if (!apiContext) {
    throw new Error('useQuery must be used within a ApolloClientContext');
  }

  const { data, loading, error } = useApolloQuery<Data, Variables>(
    gql`
      ${query}
    `,
    { variables }
  );

  return {
    data,
    isLoading: loading,
    error,
  };
};
