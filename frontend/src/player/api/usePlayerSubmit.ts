import { Mutation, useMutation } from '@/api';

import { Player } from '../types';

export const SUBMIT_PLAYER = `
  mutation SubmitPlayer($input: PlayerInput!) {
    submitPlayer(input: $input) {
      id
      realName
      playerName
      asset
    }
  }
`;

export const usePlayerSubmit = () => {
  const { mutate, data, isLoading, error } =
    useMutation<Mutation>(SUBMIT_PLAYER);

  const submitPlayer = async (player: Player) =>
    mutate({ variables: { input: player } });

  return { data: data?.submitPlayer, isLoading, error, submitPlayer };
};
