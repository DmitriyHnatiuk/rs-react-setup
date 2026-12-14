import { useState } from 'react';
import { DIVIDER } from '../../helpers/variables';
import { useWeather } from '../../hooks/useWeather';
import type {
  CityDataType,
  SavedLocationType,
  UnitsType,
  WeatherDataType,
} from '../../types/weather';
import CityList from '../CityList/CityList';
import ErrorBanner from '../ErrorBanner/ErrorBanner';
import Loader from '../Loader/Loader';
import Toast from '../Toast/Toast';
import WeatherCard from './WeatherCard/WeatherCard';

import { useSavedLocations } from '../../hooks/useSavedLocations';
import { Button } from '../Button/Button';
import SavedLocations from './SavedLocations/SavedLocations';
import styles from './style.module.css';

type PropsType = {
  cities: CityDataType[] | null;
  unit: UnitsType;
};

type CreateSavedLocationParams = {
  city: CityDataType;
  weather: WeatherDataType;
  units: UnitsType;
};

function createSavedLocation({
  city,
  weather,
  units,
}: CreateSavedLocationParams): SavedLocationType {
  return {
    id: String(city.id),
    name: city.name,
    country: city.country ?? '',
    latitude: city.latitude,
    longitude: city.longitude,
    units,
    weather,
    status: 'success',
  };
}

export default function WeatherBoard({ cities, unit }: PropsType) {
  const [selectedCity, setSelectedCity] = useState<CityDataType | null>(null);
  const [query, setQuery] = useState('');
  const { isLoading, error, weather, clearError } = useWeather({ query, unit });
  const { savedLocations, addLocation, removeLocation, refetchLocation } = useSavedLocations();

  function handleSelectCity(city: CityDataType) {
    setSelectedCity(city);
    setQuery(`${city.latitude}${DIVIDER}${city.longitude}`);
  }
  function handleSave() {
    if (!selectedCity || !weather) return;
    addLocation(createSavedLocation({ city: selectedCity, units: unit, weather }));
  }

  return (
    <div className={styles.weatherBoard}>
      <CityList list={cities} onSelect={handleSelectCity} />
      <Loader isLoading={isLoading} />
      <Toast isOpen={Boolean(error)} onClose={clearError}>
        <ErrorBanner message={error as string} />
      </Toast>
      {!error && weather && selectedCity && (
        <WeatherCard city={selectedCity} weather={weather}>
          <Button onClick={handleSave}>Save</Button>
        </WeatherCard>
      )}
      <SavedLocations
        locations={savedLocations}
        onRemove={removeLocation}
        onRefetch={refetchLocation}
      />
    </div>
  );
}
