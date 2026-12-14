import { useEffect, useState } from 'react';

import { DIVIDER } from '../helpers/variables';
import { getWeather } from '../helpers/weatherApi';
import type { UnitsType, WeatherDataType } from '../types/weather';

export type UseWeatherReturn = {
  weather: WeatherDataType | null;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
};

type ParamsType = {
  query: string | null;
  units: UnitsType;
};

export function useWeather({ query, units }: ParamsType): UseWeatherReturn {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [weather, setWeather] = useState<WeatherDataType | null>(null);

  useEffect(() => {
    if (!query) return;

    const [lat, lon] = query.split(DIVIDER);
    const controller = new AbortController();
    async function load() {
      setIsLoading(true);
      setError(null);
      setWeather(null);
      try {
        const data = await getWeather({
          lat,
          lon,
          tempUnit: units,
          signal: controller.signal,
        });
        setWeather(data);
      } catch (e) {
        if (e instanceof Error && e.name === 'AbortError') {
          return;
        }
        setError('Failed to load weather data.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
    load();
    return () => controller.abort();
  }, [query, units]);

  const clearError = () => setError(null);

  return {
    weather,
    isLoading,
    error,
    clearError,
  };
}
