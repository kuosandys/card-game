import { vi } from 'vitest';

import * as api from '@/api';

export const mockQuery = <T>(mockData: T) => {
  return vi.spyOn(api, 'useQuery').mockReturnValue({
    data: mockData,
    isLoading: false,
    error: undefined,
  });
};

export const mockQueryLoading = () => {
  return vi.spyOn(api, 'useQuery').mockReturnValue({
    data: undefined,
    isLoading: true,
    error: undefined,
  });
};

export const mockQueryError = (error: Error) => {
  return vi.spyOn(api, 'useQuery').mockReturnValue({
    data: undefined,
    isLoading: false,
    error,
  });
};

export const mockMutation = <T>(mockData: T) => {
  return vi.spyOn(api, 'useMutation').mockReturnValue({
    mutate: vi.fn(),
    data: mockData,
    isLoading: false,
    error: undefined,
  });
};

export const mockMutationLoading = () => {
  return vi.spyOn(api, 'useMutation').mockReturnValue({
    mutate: vi.fn(),
    data: undefined,
    isLoading: true,
    error: undefined,
  });
};

export const mockMutationError = (error: Error) => {
  return vi.spyOn(api, 'useMutation').mockReturnValue({
    mutate: vi.fn(),
    data: undefined,
    isLoading: false,
    error,
  });
};
