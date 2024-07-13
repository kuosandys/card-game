import {
  OperationVariables,
  QueryHookOptions,
  gql,
  useQuery as useApolloQuery,
} from '@apollo/client';

export const useQuery = <
  Data,
  Variables extends OperationVariables = Record<string, never>,
>(
  query: string,
  options?: QueryHookOptions<Data, Variables>
): { data: Data | undefined; isLoading: boolean; error: Error | undefined } => {
  const { data, loading, error } = useApolloQuery<Data, Variables>(
    gql`
      ${query}
    `,
    options
  );

  return {
    data,
    isLoading: loading,
    error,
  };
};
