import type { UnitsType, WeatherDataType, WeatherResponseType } from '../types/weather';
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

export function mapWeatherResponse(data: WeatherResponseType): WeatherDataType {
  if (!data.current) {
    throw new Error('Missing current weather data in response.');
  }

  return {
    temperature: data.current.temperature_2m,
    temperatureUnit: data.current_units?.temperature_2m ?? '°C',
    weatherCode: data.current.weather_code,
    fetchedAt: data.current.time,
  };
}

type WeatherParamsType = {
  lat: string;
  lon: string;
  tempUnit: UnitsType;
  signal: AbortSignal;
};

const units = {
  metric: 'celsius',
  imperial: 'fahrenheit',
} as const;

export async function getWeather({ lat, lon, tempUnit, signal }: WeatherParamsType) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: 'temperature_2m,weather_code',
    temperature_units: units[tempUnit],
  });
  const endpoint = `${WEATHER_URL}?${params}`;

  const data = await apiClient({ endpoint, signal });
  return mapWeatherResponse(data);
}
