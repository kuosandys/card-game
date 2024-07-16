import { ErrorBoundary } from 'react-error-boundary';

import { ApiProvider } from '@/api/ApiProvider';
import { ErrorFallback } from '@/errors';
import { Home } from '@/pages/Home';

export const App = () => {
  return (
    <ErrorBoundary fallback={<ErrorFallback />}>
      <ApiProvider>
        <Home />
      </ApiProvider>
    </ErrorBoundary>
  );
};
