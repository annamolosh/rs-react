import type { SavedLocation } from './types';

export type SavedLocationsState = SavedLocation[];

export type SavedLocationsAction =
  | { type: 'ADD_LOCATION'; location: SavedLocation }
  | { type: 'REMOVE_LOCATION'; id: string }
  | { type: 'FETCH_STARTED'; id: string }
  | {
      type: 'FETCH_SUCCESS';
      id: string;
      weather: NonNullable<SavedLocation['weather']>;
    }
  | { type: 'FETCH_ERROR'; id: string; error: string };

export function savedLocationsReducer(
  state: SavedLocationsState,
  action: SavedLocationsAction,
): SavedLocationsState {
  switch (action.type) {
    case 'ADD_LOCATION':
      return [...state, action.location];

    case 'REMOVE_LOCATION':
      return state.filter((location) => location.id !== action.id);

    case 'FETCH_STARTED':
      return state.map((location) =>
        location.id === action.id ? { ...location, status: 'loading', error: undefined } : location,
      );

    case 'FETCH_SUCCESS':
      return state.map((location) =>
        location.id === action.id
          ? { ...location, weather: action.weather, status: 'success', error: undefined }
          : location,
      );
    case 'FETCH_ERROR':
      return state.map((location) =>
        location.id === action.id
          ? { ...location, status: 'error', error: action.error }
          : location,
      );

    default:
      return state;
  }
}
