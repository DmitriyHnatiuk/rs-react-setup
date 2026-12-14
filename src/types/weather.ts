export type UnitsType = 'metric' | 'imperial';
export type StatusType = 'idle' | 'loading' | 'success' | 'error';

export type WeatherDataType = {
  temperature: number;
  temperatureUnit: string;
  weatherCode: number;
  fetchedAt: string;
};

export type WeatherResponseType = {
  latitude: number;
  longitude: number;
  timezone?: string;
  current?: {
    time: string;
    interval?: number;
    temperature_2m: number;
    weather_code: number;
  };
  current_units?: {
    temperature_2m?: string;
    weather_code?: string;
  };
};

export type CityDataType = {
  id: number;
  latitude: number;
  longitude: number;
  name: string;
  country?: string;
  timezone: string;
};

export type SavedLocationType = {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  units: UnitsType;
  weather?: WeatherDataType;
  status: StatusType;
  error?: string;
};
