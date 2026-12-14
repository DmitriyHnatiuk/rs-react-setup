import { act, renderHook, waitFor } from '@testing-library/react';

import { useSavedLocations } from '../useSavedLocations';

import { getWeather } from '../../helpers/weatherApi';

vi.mock('../../helpers/weatherApi', () => ({
  getWeather: vi.fn(),
}));
const palermo = {
  id: '2523920',
  name: 'Palermo',
  country: 'Italy',
  latitude: 38.11,
  longitude: 13.36,
  units: 'metric' as const,
  status: 'success' as const,
  error: '',
  weather: {
    fetchedAt: String(Date.now()),
    temperature: 19,
    temperatureUnit: '°C',
    weatherCode: 0,
  },
};

const STORAGE_KEY = 'mock';

const catania = { ...palermo, id: '2525068', name: 'Catania' };
describe('useSavedLocations', () => {
  afterEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });
  it('adds and removes locations', () => {
    const { result } = renderHook(() => useSavedLocations(STORAGE_KEY));

    act(() => {
      result.current.addLocation(palermo);
      result.current.addLocation(catania);
    });

    expect(result.current.savedLocations).toHaveLength(2);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')).toHaveLength(2);

    act(() => {
      result.current.removeLocation(palermo.id);
    });

    expect(result.current.savedLocations).toHaveLength(1);
    expect(result.current.savedLocations[0].name).toBe('Catania');
  });
});

describe('useSavedLocations refetch', () => {
  beforeEach(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([palermo]));
  });

  afterEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('updates weather on refetch', async () => {
    vi.mocked(getWeather).mockResolvedValueOnce({ ...palermo.weather, temperature: 24 });
    const { result } = renderHook(() => useSavedLocations(STORAGE_KEY));

    act(() => {
      result.current.refetchLocation(palermo);
    });

    await waitFor(() => {
      expect(result.current.savedLocations[0].weather?.temperature).toBe(24);
    });
  });

  it('sets error when refetch fails', async () => {
    vi.mocked(getWeather).mockRejectedValueOnce(new Error('Fetch failed'));
    const { result } = renderHook(() => useSavedLocations(STORAGE_KEY));

    act(() => {
      result.current.refetchLocation(palermo);
    });

    await waitFor(() => {
      expect(result.current.savedLocations[0].error).toBe('Fetch failed');
    });
  });
});
