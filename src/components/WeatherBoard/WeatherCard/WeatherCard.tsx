import type { ReactNode } from 'react';

import { formatDateTime, getWeatherInfo } from '../../../helpers/helpers';
import type { CityDataType, WeatherDataType } from '../../../types/weather';

import styles from './style.module.css';

type PropsType = {
  city: CityDataType;
  weather: WeatherDataType;
  children?: ReactNode;
};

export default function WeatherCard({ city, weather, children = null }: PropsType) {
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
      {children && <div className={styles.actions}>{children}</div>}
    </div>
  );
}
