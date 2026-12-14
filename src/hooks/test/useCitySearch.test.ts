import { act, renderHook, waitFor } from '@testing-library/react';

import { useCitySearch } from '../useCitySearch';

import { searchLocations } from '../../helpers/weatherApi';

vi.mock('../../helpers/weatherApi', () => ({
  searchLocations: vi.fn(),
}));

const roma = {
  id: 1,
  name: 'Rome',
  country: 'Italy',
  latitude: 41.9,
  longitude: 12.49,
};

describe('useCitySearch', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does nothing for empty query', () => {
    const { result } = renderHook(() => useCitySearch('   '));

    expect(searchLocations).not.toHaveBeenCalled();
    expect(result.current.cities).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('loads cities on valid query', async () => {
    vi.mocked(searchLocations).mockResolvedValueOnce({ results: [roma] });

    const { result } = renderHook(() => useCitySearch('Rome'));

    await waitFor(() => {
      expect(result.current.cities).toEqual([roma]);
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });
});

describe('useCitySearch errors', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sets error on failed request and clears it', async () => {
    vi.mocked(searchLocations).mockRejectedValueOnce(new Error('Bad request'));

    const { result } = renderHook(() => useCitySearch('Berlin'));

    await waitFor(() => {
      expect(result.current.error).toBe('Bad request');
    });

    act(() => result.current.clearError());

    expect(result.current.error).toBeNull();
  });
});
