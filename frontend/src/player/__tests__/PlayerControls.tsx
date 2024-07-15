import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { PlayerControls } from '../PlayerControls';

describe('PlayerControls', () => {
  it('renders sort buttons and calls handlers', async () => {
    const mockOnSort = vi.fn();
    const mockOnResetSort = vi.fn();

    render(
      <PlayerControls
        currentSort={{}}
        onSort={mockOnSort}
        onResetSort={mockOnResetSort}
      />
    );

    userEvent.click(screen.getByRole('button', { name: /Sort Ascending/ }));
    await waitFor(() => {
      expect(mockOnSort).toHaveBeenCalledWith({
        sortBy: 'realName',
        sortOrder: 'ASC',
      });
    });

    userEvent.click(screen.getByRole('button', { name: /Sort Descending/ }));
    await waitFor(() => {
      expect(mockOnSort).toHaveBeenCalledWith({
        sortBy: 'realName',
        sortOrder: 'DESC',
      });
    });

    userEvent.click(screen.getByRole('button', { name: /Reset/ }));
    await waitFor(() => {
      expect(mockOnResetSort).toHaveBeenCalled();
    });
  });
});
