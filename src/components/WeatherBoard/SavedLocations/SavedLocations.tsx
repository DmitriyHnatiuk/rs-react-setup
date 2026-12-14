import type { SavedLocationType, WeatherDataType } from '../../../types/weather';

import { Button } from '../../Button/Button';
import ErrorBanner from '../../ErrorBanner/ErrorBanner';
import WeatherCard from '../WeatherCard/WeatherCard';

import styles from './styles.module.css';

type PropsType = {
  locations: SavedLocationType[];
  onRemove: (id: string) => void;
  onRefetch: (location: SavedLocationType) => void;
};

export default function SavedLocations({ locations, onRemove, onRefetch }: PropsType) {
  return (
    <div className={styles.savedListWrapper}>
      <h2>Saved Locations</h2>
      {locations?.length > 0 ? (
        <ul className={styles.savedList}>
          {locations.map((location) => (
            <li key={location.id} className={styles.savedItem}>
              <WeatherCard
                city={{
                  id: Number(location.id),
                  latitude: location.latitude,
                  longitude: location.longitude,
                  name: location.name,
                  country: location.country,
                  timezone: location.weather?.fetchedAt ?? '',
                }}
                weather={location.weather as WeatherDataType}
              >
                <Button variant="danger" onClick={() => onRemove(location.id)}>
                  Remove
                </Button>
                <Button
                  onClick={() => onRefetch(location)}
                  disabled={location.status === 'loading'}
                >
                  {location.status === 'loading' ? 'Loading' : 'Refetch'}
                </Button>
              </WeatherCard>
              {location.status === 'error' && (
                <ErrorBanner
                  message={location.error ?? 'Failed to update weather'}
                  variant="overlay"
                  onClose={() => onRefetch(location)}
                />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No saved locations yet.</p>
      )}
    </div>
  );
}
