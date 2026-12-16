import { useEffect, useState } from 'react';
import type { SavedLocation } from './types';
import type { SavedLocationsAction } from './savedLocationsReducer';

type SavedLocationItemProps = {
  location: SavedLocation;
  dispatch: (action: SavedLocationsAction) => void;
};

type ForecastResponse = {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
};

export function SavedLocationItem({ location, dispatch }: SavedLocationItemProps) {
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchSavedWeather() {
      dispatch({ type: 'FETCH_STARTED', id: location.id });
      try {
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code&temperature_unit=celsius`;
        const response = await fetch(weatherUrl, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Failed to fetch weather data.');
        }

        const data: ForecastResponse = await response.json();
        await new Promise<void>((resolve) => {
          window.setTimeout(() => resolve(), 700);
        });
        if (controller.signal.aborted) return;

        dispatch({
          type: 'FETCH_SUCCESS',
          id: location.id,
          weather: {
            tempC: data.current.temperature_2m,
            code: data.current.weather_code,
            fetchedAt: Date.now(),
          },
        });
      } catch (caughtError) {
        if (caughtError instanceof Error && caughtError.name === 'AbortError') {
          return;
        }
        dispatch({
          type: 'FETCH_ERROR',
          id: location.id,
          error: caughtError instanceof Error ? caughtError.message : 'Something went wrong.',
        });
      }
    }
    fetchSavedWeather();
    return () => {
      controller.abort();
    };
  }, [refreshKey, location.id, location.latitude, location.longitude, dispatch]);

  return (
    <div>
      <div className="saved-location-info">
        <p className="saved-location-name">{location.name}</p>

        <div className="saved-location-weather">
          {location.status === 'loading' && <p>Updating weather...</p>}

          {location.status === 'error' && <p role="alert">{location.error}</p>}

          {location.status === 'success' && location.weather && (
            <p>
              {location.units === 'imperial'
                ? (location.weather.tempC * 9) / 5 + 32
                : location.weather.tempC}
              {location.units === 'imperial' ? ' °F' : ' °C'}
            </p>
          )}
        </div>
      </div>
      <div className="location-actions">
        <button
          className="refresh-button"
          type="button"
          disabled={location.status === 'loading'}
          onClick={() => setRefreshKey((previousKey) => previousKey + 1)}
        >
          {location.status === 'loading' ? 'Refreshing...' : 'Refresh'}
        </button>
        <button
          className="remove-button"
          type="button"
          onClick={() => dispatch({ type: 'REMOVE_LOCATION', id: location.id })}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
