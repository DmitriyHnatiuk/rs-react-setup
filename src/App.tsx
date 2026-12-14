import './styles/reset.css';
import './styles/style.css';

import { useState } from 'react';
import { useCitySearch } from './hooks/useCitySearch';

import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

import ErrorToast from './components/ErrorBanner/ErrorToast/ErrorToast';
import Header from './components/Header/Header';
import Loader from './components/Loader/Loader';
import SearchBar from './components/SearchBar/SearchBar';
import WeatherBoard from './components/WeatherBoard/WeatherBoard';

import type { UnitsType } from './types/weather';

type SearchParamsType = { query: string; unit: UnitsType };

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParamsType>({ query: '', unit: 'metric' });

  const { cities, isLoading, error, clearError } = useCitySearch(searchParams.query);

  function handleSearch(params: SearchParamsType) {
    setSearchParams(params);
  }

  return (
    <>
      <ErrorBoundary>
        <Header />
      </ErrorBoundary>
      <SearchBar isLoading={isLoading} onSearch={handleSearch} />
      <WeatherBoard cities={cities} units={searchParams.unit} />
      <Loader isLoading={isLoading} />
      <ErrorToast error={error} onClose={clearError} />
    </>
  );
}
