import { useState, type ReactNode } from 'react';
import { DIVIDER } from '../../helpers/variables';
import { useWeather } from '../../hooks/useWeather';
import type { CityDataType, UnitsType } from '../../types/weather';
import CityList from '../CityList/CityList';
import ErrorBanner from '../ErrorBanner/ErrorBanner';
import Loader from '../Loader/Loader';
import Toast from '../Toast/Toast';
import WeatherCard from './WeatherCard/WeatherCard';

import styles from './style.module.css';

type PropsType = {
  cities: CityDataType[] | null;
  unit: UnitsType;
  children?: ReactNode;
};
export default function WeatherBoard({ cities, unit, children }: PropsType) {
  const [selectedCity, setSelectedCity] = useState<CityDataType | null>(null);
  const [query, setQuery] = useState('');
  const { isLoading, error, weather, clearError } = useWeather({ query, unit });

  function handleSelectCity(city: CityDataType) {
    setSelectedCity(city);
    setQuery(`${city.latitude}${DIVIDER}${city.longitude}`);
  }
  return (
    <div className={styles.weatherBoard}>
      {children}
      <CityList list={cities} onSelect={handleSelectCity} />
      {isLoading && <Loader />}
      <Toast isOpen={Boolean(error)} onClose={clearError}>
        <ErrorBanner message={error as string} />
      </Toast>
      {!isLoading && !error && weather && selectedCity && (
        <WeatherCard city={selectedCity} weather={weather} />
      )}
    </div>
  );
}
