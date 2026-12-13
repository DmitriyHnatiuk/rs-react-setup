import { useEffect, useReducer, useState } from 'react';
import { STORAGE_KEY } from '../helpers/variables';

import { getWeather } from '../helpers/weatherApi';
import {
  initialSavedLocations,
  LOCATION_ACTIONS,
  savedLocationsReducer,
  type SavedLocationAction,
} from '../reducers/savedLocations';
import type { SavedLocationType } from '../types/weather';
import { useLocalStorage } from './useLocalStorage';

function useRefetchLocation(dispatch: React.Dispatch<SavedLocationAction>) {
  const [targetLocation, setTargetLocation] = useState<SavedLocationType | null>(null);

  useEffect(() => {
    if (!targetLocation) return;
    const controller = new AbortController();
    const { id, latitude, longitude, units } = targetLocation;

    async function load() {
      try {
        const weather = await getWeather({
          lat: String(latitude),
          lon: String(longitude),
          tempUnit: units,
          signal: controller.signal,
        });

        dispatch({
          type: LOCATION_ACTIONS.FETCH_SUCCESS,
          payload: { id, data: { weather, units } },
        });
      } catch (err) {
        if (controller.signal.aborted) return;

        dispatch({
          type: LOCATION_ACTIONS.FETCH_ERROR,
          payload: { id, error: err instanceof Error ? err.message : 'Failed to fetch weather' },
        });
      } finally {
        if (!controller.signal.aborted) setTargetLocation(null);
      }
    }

    dispatch({ type: LOCATION_ACTIONS.FETCH_START, payload: { id } });
    load();
    return () => controller.abort();
  }, [targetLocation, dispatch]);

  return setTargetLocation;
}

export function useSavedLocations() {
  const { readValue, writeValue } = useLocalStorage<SavedLocationType[]>(STORAGE_KEY);
  const [savedLocations, dispatch] = useReducer(
    savedLocationsReducer,
    initialSavedLocations,
    readValue,
  );
  const refetchLocation = useRefetchLocation(dispatch);

  function addLocation(location: SavedLocationType) {
    dispatch({ type: LOCATION_ACTIONS.ADD, payload: location });
  }

  function removeLocation(id: string) {
    dispatch({ type: LOCATION_ACTIONS.REMOVE, payload: { id } });
  }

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

  return { savedLocations, addLocation, removeLocation, refetchLocation, dispatch };
}
