export type UnitsType = 'metric' | 'imperial';
export type StatusType = 'idle' | 'loading' | 'success' | 'error';

export type WeatherDataType = {
  tempC: number;
  code: number;
  fetchedAt: number;
};

export type CityDataType = {
  id: number;
  latitude: number;
  longitude: number;
  name: string;
  country: string;
  timezone: string;
};

export type SavedLocationType = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: UnitsType;
  weather?: WeatherDataType;
  status: StatusType;
  error?: string;
};
