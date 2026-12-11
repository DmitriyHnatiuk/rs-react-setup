import './styles/reset.css';
import './styles/style.css';

import { useState } from 'react';
import ErrorBanner from './components/ErrorBanner/ErrorBanner';
import Header from './components/Header/Header';
import Loader from './components/Loader/Loader';
import SearchBar from './components/SearchBar/SearchBar';

import Toast from './components/Toast/Toast';
import { WeatherBoard } from './components/WeatherBoard/WeatherBoard';
import { useCitySearch } from './hooks/useCitySearch';

export function App() {
  const [searchParams, setSearchParams] = useState({ query: '', unit: 'metric' });
  const { cities, isLoading, error, clearError } = useCitySearch(searchParams.query);

  return (
    <>
      <Header />
      <SearchBar isLoading={isLoading} onSearch={setSearchParams} />
      <WeatherBoard cities={cities}>
        <Toast isOpen={Boolean(error)} onClose={clearError}>
          <ErrorBanner message={error as string} />
        </Toast>
        {isLoading && <Loader />}
      </WeatherBoard>
    </>
  );
}
