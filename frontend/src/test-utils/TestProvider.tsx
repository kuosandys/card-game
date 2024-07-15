import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import { ReactNode } from 'react';

interface TestProviderProps {
  children: ReactNode;
  mocks?: MockedResponse[];
}

const TestProvider = ({ children, mocks = [] }: TestProviderProps) => {
  return (
    <MockedProvider mocks={mocks} addTypename={false}>
      {children}
    </MockedProvider>
  );
};

export const withTestProvider = (children: React.ReactNode) => (
  <TestProvider>{children}</TestProvider>
);
