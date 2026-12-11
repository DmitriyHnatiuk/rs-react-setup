import { useEffect, useState } from 'react';

import { searchLocations } from '../helpers/weatherApi';
import type { CityDataType } from '../types/weather';

export type UseCitySearchReturn = {
  cities: CityDataType[] | null;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
};

type SearchStatus = {
  isLoading: boolean;
  error: string | null;
};

export function useCitySearch(query: string): UseCitySearchReturn {
  const [cities, setCities] = useState<CityDataType[] | null>(null);
  const [status, setStatus] = useState<SearchStatus>({
    isLoading: false,
    error: null,
  });

  useEffect(() => {
    if (!query.trim()) return;
    const controller = new AbortController();

    async function load() {
      setStatus({ isLoading: true, error: null });
      try {
        const data = await searchLocations({
          query,
          signal: controller.signal,
        });
        setCities(data.results ?? []);
      } catch (e) {
        if ((e as Error).name !== 'AbortError') {
          setStatus((s) => ({
            ...s,
            error: (e as Error).message || 'Failed to fetch locations',
          }));
        }
      } finally {
        setStatus((s) => ({ ...s, isLoading: false }));
      }
    }
    load();
    return () => controller.abort();
  }, [query]);

  const clearError = () => setStatus((s) => ({ ...s, error: null }));

  return {
    cities,
    isLoading: status.isLoading,
    error: status.error,
    clearError,
  };
}
