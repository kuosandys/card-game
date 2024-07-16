import '@testing-library/jest-dom/vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import {
  TestProvider,
  mockMutation,
  mockQuery,
  mockQueryError,
  mockQueryLoading,
} from '@/test-utils';

import { Players } from '../Players';

const mockPlayers = [
  { id: '1', realName: 'Aardvark', playerName: 'aardvark123', asset: 'aard' },
  { id: '2', realName: 'Capybara', playerName: 'capybara231', asset: 'capy' },
  { id: '3', realName: 'Baymax', playerName: 'baymax321', asset: 'bay' },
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
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
      expect(
        screen.getByRole('button', { name: /Aardvark/ })
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: /Capybara/ })
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: /Baymax/ })
      ).toBeInTheDocument();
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
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    const firstPlayer = screen.getByRole('button', {
      name: /Aardvark/,
    });
    const secondPlayer = screen.getByRole('button', { name: /Capybara/ });

    firstPlayer.focus();
    expect(firstPlayer).toHaveFocus();

    userEvent.tab();
    await waitFor(() => {
      expect(secondPlayer).toHaveFocus();
    });
  });

  it('sorts players by real name in ascending order', async () => {
    mockQuery({ players: mockPlayers });

    render(withWrapper(<Players />));

    await waitFor(() => {
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    mockQuery({
      players: [...mockPlayers].sort((a, b) =>
        a.realName.localeCompare(b.realName)
      ),
    });

    userEvent.click(screen.getByRole('button', { name: /Sort Ascending/ }));

    await waitFor(() => {
      const players = screen.getAllByRole('listitem');
      expect(players[0]).toHaveTextContent(/Aardvark/);
      expect(players[1]).toHaveTextContent(/Baymax/);
      expect(players[2]).toHaveTextContent(/Capybara/);
    });
  });

  it('sorts players by real name in descending order', async () => {
    mockQuery({ players: mockPlayers });

    render(withWrapper(<Players />));

    await waitFor(() => {
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    mockQuery({
      players: [...mockPlayers].sort((a, b) =>
        b.realName.localeCompare(a.realName)
      ),
    });

    userEvent.click(screen.getByRole('button', { name: /Sort Descending/ }));

    await waitFor(() => {
      const players = screen.getAllByRole('listitem');
      expect(players[0]).toHaveTextContent(/Capybara/);
      expect(players[1]).toHaveTextContent(/Baymax/);
      expect(players[2]).toHaveTextContent(/Aardvark/);
    });
  });

  it('selects and displays player details when clicked', async () => {
    mockQuery({ players: mockPlayers });
    mockMutation({});

    render(withWrapper(<Players />));

    await waitFor(() => {
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    // select first player
    userEvent.click(screen.getByRole('button', { name: /Aardvark/ }));

    await waitFor(() => {
      const playerDetails = screen.getByLabelText('Player Details');
      expect(playerDetails).toBeInTheDocument();

      const { getByText } = within(playerDetails);
      expect(getByText('Aardvark')).toBeInTheDocument();
      expect(getByText('aardvark123')).toBeInTheDocument();
      expect(getByText('aard')).toBeInTheDocument();
    });

    // select second player
    userEvent.click(screen.getByRole('button', { name: /Capybara/ }));

    await waitFor(() => {
      const playerDetails = screen.getByLabelText('Player Details');
      expect(playerDetails).toBeInTheDocument();

      const { getByText } = within(playerDetails);
      expect(getByText('Capybara')).toBeInTheDocument();
      expect(getByText('capybara231')).toBeInTheDocument();
      expect(getByText('capy')).toBeInTheDocument();
    });
  });

  it('can submit the selected player', async () => {
    mockQuery({ players: mockPlayers });
    mockMutation({
      submitPlayer: {
        id: '1',
        realName: 'Aardvark',
        playerName: 'aardvark123',
        asset: 'aard',
      },
    });

    render(withWrapper(<Players />));

    await waitFor(() => {
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    userEvent.click(screen.getByRole('button', { name: /Aardvark/ }));

    await waitFor(() => {
      const playerDetails = screen.getByLabelText('Player Details');
      expect(playerDetails).toBeInTheDocument();

      const { getByText } = within(playerDetails);
      expect(getByText('Aardvark')).toBeInTheDocument();
    });

    userEvent.click(screen.getByRole('button', { name: /Submit/ }));

    await waitFor(() => {
      expect(screen.getByText('Submitted')).toBeInTheDocument();
    });
  });
});
