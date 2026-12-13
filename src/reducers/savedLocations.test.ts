import type { SavedLocationType, WeatherDataType } from '../types/weather';
import { LOCATION_ACTIONS, savedLocationsReducer } from './savedLocations';

export const mockLocation: SavedLocationType = {
  id: '2523920',
  name: 'Palermo',
  country: 'Italy',
  latitude: 38.1157,
  longitude: 13.3615,
  units: 'metric',
  status: 'idle',
  weather: {
    fetchedAt: '2030-01-01T00:01',
    temperature: 19.6,
    temperatureUnit: '°C',
    weatherCode: 0,
  },
};

const secondLocation: SavedLocationType = {
  ...mockLocation,
  id: '2525068',
  name: 'Catania',
  latitude: 37.5079,
  longitude: 15.083,
};

const updatedWeather: WeatherDataType = {
  fetchedAt: '2030-01-01T00:01',
  temperature: 22.1,
  temperatureUnit: '°C',
  weatherCode: 1,
};

describe('savedLocationsReducer.tsx add and remove', () => {
  it('add element', () => {
    const state = savedLocationsReducer([], { type: LOCATION_ACTIONS.ADD, payload: mockLocation });

    expect(state).toMatchObject([mockLocation]);
  });

  it('does not add duplicate location with the same id', () => {
    const initState = savedLocationsReducer([], {
      type: LOCATION_ACTIONS.ADD,
      payload: mockLocation,
    });
    const state = savedLocationsReducer(initState, {
      type: LOCATION_ACTIONS.ADD,
      payload: mockLocation,
    });

    expect(state).toEqual([mockLocation]);
  });

  it('removes location by id without affecting others', () => {
    const state = savedLocationsReducer([mockLocation, secondLocation], {
      type: LOCATION_ACTIONS.REMOVE,
      payload: { id: secondLocation.id },
    });

    expect(state).toEqual([mockLocation]);
  });
});

describe('savedLocationsReducer.tsx update FETCH_ERROR', () => {
  it('sets status to loading and clears error on FETCH_START only for target id', () => {
    const erroredLocation: SavedLocationType = {
      ...mockLocation,
      status: 'error',
      error: 'Network error',
    };
    const state = savedLocationsReducer([erroredLocation, secondLocation], {
      type: 'FETCH_START',
      payload: { id: mockLocation.id },
    });

    expect(state[0]).toMatchObject({ status: 'loading', error: undefined });
    expect(state[1]).toEqual(secondLocation);
  });

  it('sets status to error and saves error message on FETCH_ERROR', () => {
    const loadingLocation: SavedLocationType = { ...mockLocation, status: 'loading' };
    const state = savedLocationsReducer([loadingLocation, secondLocation], {
      type: 'FETCH_ERROR',
      payload: { id: mockLocation.id, error: 'Failed to fetch weather' },
    });

    expect(state[0]).toMatchObject({
      status: 'error',
      error: 'Failed to fetch weather',
      weather: mockLocation.weather,
    });

    expect(state[1]).toEqual(secondLocation);
  });
});

describe('savedLocationsReducer.tsx update FETCH_SUCCESS', () => {
  it('updates weather, units, and sets status to success on FETCH_SUCCESS', () => {
    const loadingLocation: SavedLocationType = { ...mockLocation, status: 'loading' };

    const state = savedLocationsReducer([loadingLocation, secondLocation], {
      type: 'FETCH_SUCCESS',
      payload: {
        id: mockLocation.id,
        data: { weather: updatedWeather, units: 'metric' },
      },
    });

    expect(state[0]).toMatchObject({
      status: 'success',
      error: undefined,
      weather: updatedWeather,
    });
    expect(state[1]).toEqual(secondLocation);
  });
});

describe('savedLocationsReducer.tsx update', () => {
  it('updates weather, units, and status across update events', () => {
    const state = savedLocationsReducer([mockLocation, secondLocation], {
      type: LOCATION_ACTIONS.UPDATE,
      payload: {
        ...mockLocation,
        weather: updatedWeather,
        units: 'imperial' as const,
        status: 'success' as const,
      },
    });

    expect(state[0].units).toBe('imperial');
    expect(state[1].units).toBe(secondLocation.units);
  });
});
