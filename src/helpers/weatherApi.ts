import type { UnitsType } from '../types/weather';
import { apiClient } from './apiClient';
import { GEO_URL, WEATHER_URL } from './variables';

type ParamsType = {
  query: string;
  signal: AbortSignal;
};
export function searchLocations({ query, signal }: ParamsType) {
  const encodedQuery = encodeURIComponent(query.trim());
  const endpoint = `${GEO_URL}/search?name=${encodedQuery}`;

  return apiClient({ endpoint, signal });
}

type WeatherParamsType = {
  lat: number;
  lon: number;
  tempUnit?: UnitsType;
  signal: AbortSignal;
};

const units = {
  metric: 'celsius',
  imperial: 'fahrenheit',
} as const;

export function getWeather({ lat, lon, tempUnit, signal }: WeatherParamsType) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: 'current=temperature_2,weather_code',
    ...(tempUnit ? { temperature_units: units[tempUnit] } : {}),
  });
  const endpoint = `${WEATHER_URL}?${params}`;

  return apiClient({ endpoint, signal });
}
