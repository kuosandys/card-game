import { Players } from '@/player';
import { PageContainer } from '@/ui/PageContainer';
import { Typography } from '@/ui/Typography';

export const Home = () => {
  return (
    <PageContainer>
      <Typography variant="h1">Omnevo Card Game</Typography>
      <Players />
    </PageContainer>
  );
};
