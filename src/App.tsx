import './styles/reset.css';
import './styles/style.css';

import { useEffect, useState } from 'react';
import CityList from './components/CityList/CityList';
import ErrorBanner from './components/ErrorBanner/ErrorBanner';
import Header from './components/Header/Header';
import Loader from './components/Loader/Loader';
import SearchBar from './components/SearchBar/SearchBar';

import { searchLocations } from './helpers/weatherApi';
import type { CityDataType } from './types/weather';

export function App() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setSearchError] = useState('');
  const [result, setResults] = useState<CityDataType[]>([]);

  useEffect(() => {
    if (!query.trim()) return;
    const controller = new AbortController();

    async function load() {
      setIsLoading(true);
      setSearchError('');
      try {
        const data = await searchLocations({
          query,
          signal: controller.signal,
        });
        setResults(data.results ?? []);
      } catch (e) {
        if ((e as Error).name !== 'AbortError') {
          setSearchError((e as Error).message || 'Failed to fetch locations');
        }
      } finally {
        setIsLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [query]);

  return (
    <>
      <Header />
      <SearchBar isLoading={isLoading} onSearch={(q) => setQuery(q)} />
      <CityList list={result} />
      <ErrorBanner message={error} />
      {isLoading && <Loader />}
    </>
  );
}
