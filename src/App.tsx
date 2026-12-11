import './styles/reset.css';
import './styles/style.css';

import { useEffect, useState } from 'react';
import ErrorBanner from './components/ErrorBanner/ErrorBanner';
import Header from './components/Header/Header';
import Loader from './components/Loader/Loader';
import SearchBar from './components/SearchBar/SearchBar';

import Toast from './components/Toast/Toast';
import { WeatherBoard } from './components/WeatherBoard/WeatherBoard';
import { searchLocations } from './helpers/weatherApi';
import type { CityDataType } from './types/weather';

type SearchStatus = {
  isLoading: boolean;
  error: string | null;
};

export function App() {
  const [searchParams, setSearchParams] = useState({ query: '', unit: 'metric' });
  const [cities, setCities] = useState<CityDataType[] | null>(null);
  const [searchStatus, setSearchStatus] = useState<SearchStatus>({
    isLoading: false,
    error: null,
  });

  useEffect(() => {
    if (!searchParams.query.trim()) return;
    const controller = new AbortController();
    async function load() {
      setSearchStatus({ isLoading: true, error: null });
      try {
        const data = await searchLocations({
          query: searchParams.query,
          signal: controller.signal,
        });
        setCities(data.results ?? []);
      } catch (e) {
        if ((e as Error).name !== 'AbortError') {
          setSearchStatus((s) => ({
            ...s,
            error: (e as Error).message || 'Failed to fetch locations',
          }));
        }
      } finally {
        setSearchStatus((s) => ({ ...s, isLoading: false }));
      }
    }
    load();
    return () => controller.abort();
  }, [searchParams.query]);
  return (
    <>
      <Header />
      <SearchBar isLoading={searchStatus.isLoading} onSearch={setSearchParams} />
      <WeatherBoard cities={cities}>
        <Toast
          isOpen={Boolean(searchStatus.error)}
          onClose={() => setSearchStatus((s) => ({ ...s, error: null }))}
        >
          <ErrorBanner message={searchStatus.error as string} />
        </Toast>
        {searchStatus.isLoading && <Loader />}
      </WeatherBoard>
    </>
  );
}
