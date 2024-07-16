import '@testing-library/jest-dom';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { useQuery } from '@/api';

import { Players } from '../Players';

jest.mock('@/api', () => ({
  useQuery: jest.fn(),
}));

const mockPlayers = [
  { id: '1', realName: 'Baymax', playerName: 'baymax123', asset: 'meow' },
  { id: '2', realName: 'Bob', playerName: 'bob321', asset: 'woof' },
];

describe('Players', () => {
  it('displays a list of players', async () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: { players: mockPlayers },
      isLoading: false,
      error: undefined,
    });

    render(<Players />);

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
    (useQuery as jest.Mock).mockReturnValue({
      data: undefined,
      isLoading: true,
      error: undefined,
    });

    render(<Players />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays error state', async () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('An error occurred'),
    });

    render(<Players />);

    await waitFor(() => {
      expect(screen.getByText('Unable to load players.')).toBeInTheDocument();
    });
  });

  it('handles keyabord navigation', async () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: { players: mockPlayers },
      isLoading: false,
      error: undefined,
    });

    render(<Players />);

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
    (useQuery as jest.Mock).mockReturnValue({
      data: { players: mockPlayers },
      isLoading: false,
      error: undefined,
    });

    render(<Players />);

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
