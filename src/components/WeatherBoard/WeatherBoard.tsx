import { useState } from 'react';

import { DIVIDER, STORAGE_KEY } from '../../helpers/variables';
import { useWeather } from '../../hooks/useWeather';
import type {
  CityDataType,
  SavedLocationType,
  UnitsType,
  WeatherDataType,
} from '../../types/weather';

import { Button } from '../Button/Button';
import CityList from '../CityList/CityList';
import ErrorToast from '../ErrorBanner/ErrorToast/ErrorToast';
import Loader from '../Loader/Loader';
import SavedLocations from './SavedLocations/SavedLocations';
import WeatherCard from './WeatherCard/WeatherCard';

import { useSavedLocations } from '../../hooks/useSavedLocations';
import { Wrapper } from '../Wrapper/Wrapper';
import styles from './style.module.css';

type PropsType = {
  cities: CityDataType[] | null;
  units: UnitsType;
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

export default function WeatherBoard({ cities, units }: PropsType) {
  const [selectedCity, setSelectedCity] = useState<CityDataType | null>(null);
  const query = selectedCity ? `${selectedCity.latitude}${DIVIDER}${selectedCity.longitude}` : '';

  const { isLoading, error, weather, clearError } = useWeather({ query, units });
  const { savedLocations, addLocation, removeLocation, refetchLocation } =
    useSavedLocations(STORAGE_KEY);

  function handleSave() {
    if (!selectedCity || !weather) return;
    addLocation(createSavedLocation({ city: selectedCity, units, weather }));
  }

  return (
    <div className={styles.weatherBoard}>
      <CityList list={cities} onSelect={setSelectedCity} selectedId={Number(selectedCity?.id)} />
      <Wrapper className={styles.weatherSlot}>
        {weather && selectedCity && (
          <WeatherCard city={selectedCity} weather={weather}>
            <Button onClick={handleSave}>Save</Button>
          </WeatherCard>
        )}
      </Wrapper>
      <SavedLocations
        locations={savedLocations}
        onRemove={removeLocation}
        onRefetch={refetchLocation}
      />
      <Loader isLoading={isLoading} />
      <ErrorToast error={error} onClose={clearError} />
    </div>
  );
}
