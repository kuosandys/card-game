import { usePlayers } from '@/player/usePlayers';

export const Home = () => {
  const { data } = usePlayers();
  return <div>Home</div>;
};
