import { useEffect, useReducer } from 'react';
import { STORAGE_KEY } from '../helpers/variables';

import { getWeather } from '../helpers/weatherApi';
import {
  initialSavedLocations,
  LOCATION_ACTIONS,
  savedLocationsReducer,
} from '../reducers/savedLocations';
import type { SavedLocationType } from '../types/weather';
import { useLocalStorage } from './useLocalStorage';

export function useSavedLocations() {
  const { readValue, writeValue } = useLocalStorage<SavedLocationType[]>(STORAGE_KEY);
  const [savedLocations, dispatch] = useReducer(
    savedLocationsReducer,
    initialSavedLocations,
    readValue,
  );
  useEffect(() => {
    const isLoading = savedLocations.some((item) => item.status === 'loading');
    if (isLoading) return;
    const cleanList = savedLocations.map((location) => ({
      ...location,
      status: 'success' as const,
      error: '',
    }));
    writeValue(cleanList);
  }, [savedLocations, writeValue]);

  function addLocation(location: SavedLocationType) {
    dispatch({ type: LOCATION_ACTIONS.ADD, payload: location });
  }
  function removeLocation(id: string) {
    dispatch({ type: LOCATION_ACTIONS.REMOVE, payload: { id } });
  }
  async function refetchLocation(location: SavedLocationType) {
    const controller = new AbortController();
    const { id, latitude, longitude, units } = location;
    dispatch({ type: LOCATION_ACTIONS.FETCH_START, payload: { id } });
    try {
      const weather = await getWeather({
        lat: String(latitude),
        lon: String(longitude),
        tempUnit: units,
        signal: controller.signal,
      });
      dispatch({ type: LOCATION_ACTIONS.FETCH_SUCCESS, payload: { id, data: { weather, units } } });
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      dispatch({
        type: LOCATION_ACTIONS.FETCH_ERROR,
        payload: { id, error: err instanceof Error ? err.message : 'Failed to fetch weather' },
      });
    }
  }

  return { savedLocations, addLocation, removeLocation, refetchLocation, dispatch };
}
