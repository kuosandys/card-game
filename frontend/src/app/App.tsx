import { ApiProvider } from '@/api/ApiProvider';
import { Home } from '@/pages/Home';

export const App = () => {
  return (
    <ApiProvider>
      <Home />
    </ApiProvider>
  );
};
