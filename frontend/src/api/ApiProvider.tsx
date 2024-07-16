import {
  ApolloClient,
  ApolloProvider,
  InMemoryCache,
  NormalizedCacheObject,
} from '@apollo/client';
import { ReactNode, createContext } from 'react';

const backendPort = import.meta.env.BACKEND_PORT || '8080';

interface ApiContextType {
  client: ApolloClient<NormalizedCacheObject>;
}

export const ApiContext = createContext<ApiContextType | undefined>(undefined);

interface ApiProviderProps {
  children: ReactNode;
}

export const ApiProvider = ({ children }: ApiProviderProps) => {
  const client = new ApolloClient({
    uri: `http://localhost:${backendPort}/query`,
    cache: new InMemoryCache(),
  });

  const value = { client };

  return (
    <ApiContext.Provider value={value}>
      <ApolloProvider client={client}>{children}</ApolloProvider>
    </ApiContext.Provider>
  );
};
