import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import {
  mockMutation,
  mockQuery,
  mockQueryError,
  mockQueryLoading,
  withTestProvider,
} from '@/test-utils';

import { Players } from '../Players';

const mockPlayers = [
  { id: '1', realName: 'Aardvark', playerName: 'aardvark123', asset: 'aard' },
  { id: '2', realName: 'Capybara', playerName: 'capybara231', asset: 'capy' },
  { id: '3', realName: 'Baymax', playerName: 'baymax321', asset: 'bay' },
];

describe('Players', () => {
  it(' displays a list of players', async () => {
    mockQuery({ players: mockPlayers });

    render(withTestProvider(<Players />));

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

    render(withTestProvider(<Players />));

    expect(screen.getByLabelText('Loading players')).toBeInTheDocument();
  });

  it('displays error state', async () => {
    mockQueryError(new Error('oops'));

    render(withTestProvider(<Players />));

    await waitFor(() => {
      expect(
        screen.getByText('Unable to load players, please try again later.')
      ).toBeInTheDocument();
    });
  });

  it('handles keyabord navigation', async () => {
    mockQuery({ players: mockPlayers });

    render(withTestProvider(<Players />));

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

    render(withTestProvider(<Players />));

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

    render(withTestProvider(<Players />));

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
    mockMutation({
      submitPlayer: {
        id: '1',
        realName: 'Aardvark',
        playerName: 'aardvark123',
        asset: 'aard',
      },
    });

    render(withTestProvider(<Players />));

    await waitFor(() => {
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    // select first player
    userEvent.click(screen.getByRole('button', { name: /Baymax/ }));

    await waitFor(() => {
      const playerDetails = screen.getByLabelText('Player Details');
      expect(playerDetails).toBeInTheDocument();

      const realNameLabel = screen.getByLabelText(/Real Name/);
      expect(realNameLabel).toBeInTheDocument();
      const realNameTextarea = screen.getByRole('textbox', {
        name: 'Real Name value',
      });
      expect(realNameTextarea).toBeInTheDocument();
      expect(realNameTextarea).toHaveValue('Baymax');

      const playerNameLabel = screen.getByLabelText(/Player Name/);
      expect(playerNameLabel).toBeInTheDocument();
      const playerNameTextarea = screen.getByRole('textbox', {
        name: 'Player Name value',
      });
      expect(playerNameTextarea).toBeInTheDocument();
      expect(playerNameTextarea).toHaveValue('baymax321');

      const assetLabel = screen.getByLabelText(/Asset/);
      expect(assetLabel).toBeInTheDocument();
      const assetTextarea = screen.getByRole('textbox', {
        name: 'Asset value',
      });
      expect(assetTextarea).toBeInTheDocument();
      expect(assetTextarea).toHaveValue('bay');
    });

    // select second player
    userEvent.click(screen.getByRole('button', { name: /Capybara/ }));

    await waitFor(() => {
      const playerDetails = screen.getByLabelText(/Player Details/);
      expect(playerDetails).toBeInTheDocument();

      const realNameLabel = screen.getByLabelText(/Real Name/);
      expect(realNameLabel).toBeInTheDocument();
      const realNameTextarea = screen.getByRole('textbox', {
        name: 'Real Name value',
      });
      expect(realNameTextarea).toBeInTheDocument();

      const playerNameLabel = screen.getByLabelText(/Player Name/);
      expect(playerNameLabel).toBeInTheDocument();
      const playerNameTextarea = screen.getByRole('textbox', {
        name: 'Player Name value',
      });
      expect(playerNameTextarea).toBeInTheDocument();
      expect(playerNameTextarea).toHaveValue('capybara231');

      const assetLabel = screen.getByLabelText(/Asset/);
      expect(assetLabel).toBeInTheDocument();
      const assetTextarea = screen.getByRole('textbox', {
        name: 'Asset value',
      });
      expect(assetTextarea).toBeInTheDocument();
      expect(assetTextarea).toHaveValue('capy');
    });
  });
});
