import '@testing-library/jest-dom/vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import {
  TestProvider,
  mockQuery,
  mockQueryError,
  mockQueryLoading,
} from '@/test-utils';

import { Players } from '../Players';

const mockPlayers = [
  { id: '1', realName: 'Baymax', playerName: 'baymax123', asset: 'meow' },
  { id: '2', realName: 'Bob', playerName: 'bob321', asset: 'woof' },
];

const withWrapper = (children: React.ReactNode) => (
  <TestProvider>{children}</TestProvider>
);

describe('Players', () => {
  it(' displays a list of players', async () => {
    mockQuery({ players: mockPlayers });

    render(withWrapper(<Players />));

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Players' })
      ).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
      expect(
        screen.getByRole('button', { name: /Baymax/ })
      ).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Bob/ })).toBeInTheDocument();
    });
  });

  it('displays loading state', () => {
    mockQueryLoading();

    render(withWrapper(<Players />));

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays error state', async () => {
    mockQueryError(new Error('oops'));

    render(withWrapper(<Players />));

    await waitFor(() => {
      expect(screen.getByText('Unable to load players.')).toBeInTheDocument();
    });
  });

  it('handles keyabord navigation', async () => {
    mockQuery({ players: mockPlayers });

    render(withWrapper(<Players />));

    await waitFor(() => {
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });

    const firstPlayer = screen.getByRole('button', {
      name: /Baymax/,
    });
    const secondPlayer = screen.getByRole('button', { name: /Bob/ });

    firstPlayer.focus();
    expect(firstPlayer).toHaveFocus();

    userEvent.tab();
    await waitFor(() => {
      expect(secondPlayer).toHaveFocus();
    });
  });

  it('selects and displays player details when clicked', async () => {
    mockQuery({ players: mockPlayers });

    render(withWrapper(<Players />));

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /Baymax/ })
      ).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Bob/ })).toBeInTheDocument();
    });

    // select first player
    userEvent.click(screen.getByRole('button', { name: /Baymax/ }));

    await waitFor(() => {
      const playerDetails = screen.getByLabelText('Player Details');
      expect(playerDetails).toBeInTheDocument();

      const { getByText } = within(playerDetails);
      expect(getByText('Baymax')).toBeInTheDocument();
      expect(getByText('baymax123')).toBeInTheDocument();
      expect(getByText('meow')).toBeInTheDocument();
    });

    // select second player
    userEvent.click(screen.getByRole('button', { name: /Bob/ }));

    await waitFor(() => {
      const playerDetails = screen.getByLabelText('Player Details');
      expect(playerDetails).toBeInTheDocument();

      const { getByText } = within(playerDetails);
      expect(getByText('Bob')).toBeInTheDocument();
      expect(getByText('bob321')).toBeInTheDocument();
      expect(getByText('woof')).toBeInTheDocument();
    });
  });
});
