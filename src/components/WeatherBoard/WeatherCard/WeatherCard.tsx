import { CODE_LABELS } from '../../../helpers/variables';
import type { CityDataType, WeatherDataType } from '../../../types/weather';
import styles from './style.module.css';

type PropsType = {
  city: CityDataType;
  weather: WeatherDataType;
};

function getWeatherInfo(code: number) {
  return CODE_LABELS[code] ?? { label: `Code ${code}`, icon: '🌡️' };
}

function formatDateTime(isoString: string) {
  const date = new Date(isoString);

  return date.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function WeatherCard({ city, weather }: PropsType) {
  const { fetchedAt, temperature, temperatureUnit, weatherCode } = weather;
  const { label, icon } = getWeatherInfo(weatherCode);
  const roundedTemp = Math.round(Number(temperature));

  return (
    <div className={styles.weatherCard}>
      <div className={styles.weatherCardHeader}>
        <div>
          <h3 className={styles.cityName}>{city.name}</h3>
          {city.country && <p className={styles.country}>{city.country}</p>}
        </div>
        <span className={styles.updatedAt}>Updated: {formatDateTime(fetchedAt)}</span>
      </div>

      <div className={styles.mainInfo}>
        <span className={styles.icon}>{icon}</span>
        <div className={styles.temperatureBox}>
          <span className={styles.temperature}>
            {roundedTemp}
            <span className={styles.unit}>{temperatureUnit}</span>
          </span>
          <span className={styles.condition}>{label}</span>
        </div>
      </div>
    </div>
  );
}
