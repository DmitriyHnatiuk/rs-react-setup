import { act, renderHook, waitFor } from '@testing-library/react';

import { useWeather } from '../useWeather';

import { DIVIDER } from '../../helpers/variables';
import { getWeather } from '../../helpers/weatherApi';

vi.mock('../../helpers/weatherApi', () => ({ getWeather: vi.fn() }));

const sampleWeather = {
  fetchedAt: String(Date.now()),
  temperature: 14,
  temperatureUnit: '°C',
  weatherCode: 1,
};

describe('useWeather', () => {
  beforeEach(() => vi.clearAllMocks());

  it('skips fetch when query is null', () => {
    const { result } = renderHook(() => useWeather({ query: null, units: 'metric' }));

    expect(getWeather).not.toHaveBeenCalled();
    expect(result.current.weather).toBeNull();
  });

  it('loads weather by coordinates', async () => {
    vi.mocked(getWeather).mockResolvedValueOnce(sampleWeather);
    const { result } = renderHook(() =>
      useWeather({ query: `48.2${DIVIDER}16.37`, units: 'metric' }),
    );

    await waitFor(() => expect(result.current.weather).toEqual(sampleWeather));

    expect(getWeather).toHaveBeenCalledWith(
      expect.objectContaining({ lat: '48.2', lon: '16.37', tempUnit: 'metric' }),
    );
  });

  it('handles error and clears it', async () => {
    vi.mocked(getWeather).mockRejectedValueOnce(new Error('Network error'));
    const { result } = renderHook(() =>
      useWeather({ query: `48.2${DIVIDER}16.37`, units: 'metric' }),
    );

    await waitFor(() => expect(result.current.error).toBe('Failed to load weather data.'));
    act(() => result.current.clearError());

    expect(result.current.error).toBeNull();
  });
});
