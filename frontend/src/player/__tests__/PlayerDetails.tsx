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

  it('displays player details', () => {
    mockMutation({});
    render(withTestProvider(<PlayerDetails {...mockPlayer} />));
    expect(screen.getByLabelText('Real Name')).toHaveValue('Baymax');
    expect(screen.getByLabelText('Player Name')).toHaveValue('baymax123');
    expect(screen.getByLabelText('Asset')).toHaveValue('bay');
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
