import './styles/reset.css';
import './styles/style.css';

import { useState } from 'react';
import { useCitySearch } from './hooks/useCitySearch';

import ErrorBanner from './components/ErrorBanner/ErrorBanner';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import Header from './components/Header/Header';
import Loader from './components/Loader/Loader';
import SearchBar from './components/SearchBar/SearchBar';
import Toast from './components/Toast/Toast';
import WeatherBoard from './components/WeatherBoard/WeatherBoard';

import type { UnitsType } from './types/weather';

type SearchParamsType = { query: string; unit: UnitsType };

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParamsType>({ query: '', unit: 'metric' });
  const { cities, isLoading, error, clearError } = useCitySearch(searchParams.query);

  return (
    <ErrorBoundary>
      <ErrorBoundary>
        <Header />
      </ErrorBoundary>
      <SearchBar isLoading={isLoading} onSearch={setSearchParams} />
      <WeatherBoard cities={cities} unit={searchParams.unit}>
        <Toast isOpen={Boolean(error)} onClose={clearError}>
          <ErrorBanner message={error as string} />
        </Toast>
        {isLoading && <Loader />}
      </WeatherBoard>
    </ErrorBoundary>
  );
}
