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

    const realNameLabel = screen.getByText('Real Name:');
    expect(realNameLabel).toBeInTheDocument();
    expect(realNameLabel.id).toBe('Real Name');
    const realNameValue = screen.getByText('Baymax');
    expect(realNameValue).toBeInTheDocument();
    expect(realNameValue.getAttribute('aria-labelledby')).toBe(
      realNameLabel.id
    );

    const playerNameLabel = screen.getByText('Player Name:');
    expect(playerNameLabel).toBeInTheDocument();
    expect(playerNameLabel.id).toBe('Player Name');

    const playerNameValue = screen.getByText('baymax123');
    expect(playerNameValue).toBeInTheDocument();
    expect(playerNameValue.getAttribute('aria-labelledby')).toBe(
      playerNameLabel.id
    );

    const assetLabel = screen.getByText('Asset:');
    expect(assetLabel).toBeInTheDocument();
    expect(assetLabel.id).toBe('Asset');
    const assetValue = screen.getByText('bay');
    expect(assetValue).toBeInTheDocument();
    expect(assetValue.getAttribute('aria-labelledby')).toBe(assetLabel.id);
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
