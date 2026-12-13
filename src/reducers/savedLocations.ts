import { STORAGE_KEY } from '../helpers/variables';
import type { SavedLocationType } from '../types/weather';

export const LOCATION_ACTIONS = {
  ADD: 'ADD_LOCATION',
  UPDATE: 'UPDATE_WEATHER',
  REMOVE: 'REMOVE_LOCATION',
  FETCH_START: 'FETCH_START',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_ERROR: 'FETCH_ERROR',
} as const;

export type SavedLocationAction =
  | { type: typeof LOCATION_ACTIONS.ADD; payload: SavedLocationType }
  | { type: typeof LOCATION_ACTIONS.REMOVE; payload: { id: string } }
  | { type: typeof LOCATION_ACTIONS.UPDATE; payload: SavedLocationType }
  | { type: typeof LOCATION_ACTIONS.FETCH_START; payload: { id: string } }
  | {
      type: typeof LOCATION_ACTIONS.FETCH_SUCCESS;
      payload: { id: string; data: Partial<SavedLocationType> };
    }
  | { type: typeof LOCATION_ACTIONS.FETCH_ERROR; payload: { id: string; error: string } };

type ReducerHandlerType<S, A> = (state: S, action: A) => S;

type ActinHandlersType<S, A extends { type: string }> = {
  [K in A['type']]: (state: S, action: Extract<A, { type: K }>) => S;
};

export const initialSavedLocations: SavedLocationType[] = [];

export function initSavedLocations(initialState: SavedLocationType[]): SavedLocationType[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;

    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedLocationType[]) : initialState;
  } catch {
    return initialState;
  }
}

const ACTIONS_HANDLERS: ActinHandlersType<SavedLocationType[], SavedLocationAction> = {
  [LOCATION_ACTIONS.ADD]: (state, action) => {
    const exists = state.some((item) => item.id === action.payload.id);
    if (exists) return state;
    return [...state, action.payload];
  },

  [LOCATION_ACTIONS.UPDATE]: (state, action) =>
    state.map((item) =>
      item.id === action.payload.id
        ? {
            ...item,
            weather: action.payload.weather,
            units: action.payload.units,
            status: action.payload.status,
          }
        : item,
    ),

  [LOCATION_ACTIONS.REMOVE]: (state, action) =>
    state.filter((item) => item.id !== action.payload.id),

  [LOCATION_ACTIONS.FETCH_START]: (state, action) =>
    state.map((item) =>
      item.id === action.payload.id ? { ...item, status: 'loading', error: undefined } : item,
    ),

  [LOCATION_ACTIONS.FETCH_SUCCESS]: (state, action) =>
    state.map((item) =>
      item.id === action.payload.id
        ? { ...item, ...action.payload.data, status: 'success', error: undefined }
        : item,
    ),

  [LOCATION_ACTIONS.FETCH_ERROR]: (state, action) =>
    state.map((item) =>
      item.id === action.payload.id
        ? { ...item, status: 'error', error: action.payload.error }
        : item,
    ),
};

export function savedLocationsReducer(
  state: SavedLocationType[],
  action: SavedLocationAction,
): SavedLocationType[] {
  const handler = ACTIONS_HANDLERS[action.type] as ReducerHandlerType<
    SavedLocationType[],
    SavedLocationAction
  >;
  return handler ? handler(state, action) : state;
}
