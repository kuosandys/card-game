import { Button } from '../ui/Button';
import { Typography } from '../ui/Typography';

export const ErrorFallback = () => {
  return (
    <div role="alert">
      <Typography variant="h2">Aww snap, something went wrong.</Typography>
      <Button onClick={() => window.location.assign(window.location.origin)}>
        Refresh
      </Button>
    </div>
  );
};
