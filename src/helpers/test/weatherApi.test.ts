import { apiClient } from '../apiClient';
import { getWeather, mapWeatherResponse, searchLocations } from '../weatherApi';

import { GEO_URL, WEATHER_URL } from '../variables';

vi.mock('../apiClient', () => ({ apiClient: vi.fn() }));

const signal = new AbortController().signal;

describe('weatherApi', () => {
  beforeEach(() => vi.clearAllMocks());

  it('searchLocations builds geo url', async () => {
    await searchLocations({ query: ' Kyiv ', signal });

    expect(apiClient).toHaveBeenCalledWith({ endpoint: `${GEO_URL}/search?name=Kyiv`, signal });
  });

  it('mapWeatherResponse maps data or throws', () => {
    const data = { current: { temperature_2m: 12, weather_code: 3, time: '2030-01-01' } } as never;
    expect(mapWeatherResponse(data)).toEqual({
      temperature: 12,
      temperatureUnit: '°C',
      weatherCode: 3,
      fetchedAt: '2030-01-01',
    });

    expect(() => mapWeatherResponse({} as never)).toThrow();
  });

  it('getWeather requests weather and maps result', async () => {
    vi.mocked(apiClient).mockResolvedValue({
      current: { temperature_2m: 10, weather_code: 0, time: '2030-01-01' },
    });
    const res = await getWeather({ lat: '49', lon: '28', tempUnit: 'imperial', signal });
    expect(apiClient).toHaveBeenCalledWith({
      endpoint: `${WEATHER_URL}?latitude=49&longitude=28&current=temperature_2m%2Cweather_code&temperature_unit=fahrenheit`,
      signal,
    });

    expect(res.temperature).toBe(10);
  });
});
