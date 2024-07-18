import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import {
  mockMutation,
  mockMutationError,
  mockMutationLoading,
  withTestProvider,
} from '@/test-utils';

import { PlayerDetails } from '../PlayerDetails';

describe('PlayerDetails', () => {
  const mockPlayer = {
    id: '1',
    realName: 'Baymax',
    playerName: 'baymax123',
    asset: 'bay',
  };

  it('displays player details', async () => {
    mockMutation({});
    render(withTestProvider(<PlayerDetails {...mockPlayer} />));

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
    expect(playerNameTextarea).toHaveValue('baymax123');

    const assetLabel = screen.getByLabelText(/Asset/);
    expect(assetLabel).toBeInTheDocument();
    const assetTextarea = screen.getByRole('textbox', {
      name: 'Asset value',
    });
    expect(assetTextarea).toBeInTheDocument();
    expect(assetTextarea).toHaveValue('bay');
  });

  it('can submit the player', async () => {
    mockMutation({
      submitPlayer: {
        id: '1',
        realName: 'Baymax',
        playerName: 'baymax123',
        asset: 'bay',
      },
    });

    render(withTestProvider(<PlayerDetails {...mockPlayer} />));
    userEvent.click(screen.getByRole('button', { name: /Submit/ }));
    await waitFor(() => {
      expect(screen.getByText('Submitted')).toBeInTheDocument();
    });
  });

  it('displays loading state', () => {
    mockMutationLoading();
    render(withTestProvider(<PlayerDetails {...mockPlayer} />));
    expect(screen.getByLabelText('Submitting player')).toBeInTheDocument();
  });

  it('handles submission errors', async () => {
    mockMutationError(new Error('submission failed'));

    render(withTestProvider(<PlayerDetails {...mockPlayer} />));
    userEvent.click(screen.getByRole('button', { name: /Submit/ }));

    await waitFor(() => {
      expect(
        screen.getByText('Unable to submit player, please try again later.')
      ).toBeInTheDocument();
    });
  });
});
