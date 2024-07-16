import { Box } from '@/ui/Box';
import { Button } from '@/ui/Button';

import { PlayersQueryOptions } from './api/usePlayersQuery';

interface Props {
  currentSort: PlayersQueryOptions;
  onSort: (options: PlayersQueryOptions) => void;
  onResetSort: () => void;
}

export const PlayerControls = ({ currentSort, onSort, onResetSort }: Props) => {
  const isSortActive = (sortOrder: 'ASC' | 'DESC') =>
    currentSort.sortBy === 'realName' && currentSort.sortOrder === sortOrder;

  return (
    <Box gap="sm" direction="row">
      <Button
        onClick={() => onSort({ sortBy: 'realName', sortOrder: 'ASC' })}
        title="Sort players by real name ascending"
        isActive={isSortActive('ASC')}
        variant="secondary"
      >
        Sort Ascending
      </Button>
      <Button
        onClick={() => onSort({ sortBy: 'realName', sortOrder: 'DESC' })}
        title="Sort players by real name descending"
        isActive={isSortActive('DESC')}
        variant="secondary"
      >
        Sort Descending
      </Button>
      <Button onClick={onResetSort} title="Reset sorting" variant="tertiary">
        Reset
      </Button>
    </Box>
  );
};
