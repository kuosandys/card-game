import { gql, useMutation as useApolloMutation } from '@apollo/client';
import { useContext } from 'react';

import { reportError } from '@/errors';

import { ApiContext } from './ApiProvider';

export const useMutation = <Data>(
  mutation: string,
  variables?: Record<string, unknown>
): {
  mutate: (variables: Record<string, unknown>) => void;
  data: Data | undefined;
  isLoading: boolean;
  error: Error | undefined;
} => {
  const apiContext = useContext(ApiContext);
  if (!apiContext) {
    throw new Error('useMutation must be used within a ApolloClientContext');
  }

  const [mutate, { data, loading, error }] = useApolloMutation<Data>(
    gql`
      ${mutation}
    `,
    { variables, onError: reportError }
  );

  return {
    mutate,
    data: data ?? undefined,
    isLoading: loading,
    error,
  };
};
