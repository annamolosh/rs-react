import './App.css';
import { useEffect, useReducer, useState, type SubmitEvent } from 'react';
import { savedLocationsReducer } from './savedLocationsReducer';
import type { Units } from './types';

import { SavedLocationItem } from './SavedLocationItem';

import { useLocalStorage } from './useLocalStorage';
import type { SavedLocation } from './types';

type SubmittedRequest = {
  city: string;
  units: Units;
};

type CurrentLocation = {
  name: string;
  latitude: number;
  longitude: number;
};

type WeatherData = {
  temperature: number;
  weatherCode: number;
};

type GeocodingResult = {
  latitude: number;
  longitude: number;
  name: string;
};

type GeocodingResponse = {
  results?: GeocodingResult[];
};

type ForecastResponse = {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
};
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [search, setSearch] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [submittedRequest, setSubmittedRequest] = useState<SubmittedRequest | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    'saved-locations',
    [],
  );
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, storedLocations);
  const [currentLocation, setCurrentLocation] = useState<CurrentLocation | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      if (!submittedRequest) {
        return;
      }

      const city = submittedRequest.city.trim();
      if (!city) {
        setError('Please enter a city name.');
        return;
      }

      const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

      setIsLoading(true);
      setError(null);
      setWeather(null);

      try {
        const response = await fetch(geocodingUrl);
        if (!response.ok) {
          throw new Error('Failed to fetch city data.');
        }

        const data: GeocodingResponse = await response.json();
        const location = data.results?.[0];
        if (!location) {
          setError('City not found.');
          return;
        }
        setCurrentLocation({
          name: location.name,
          latitude: location.latitude,
          longitude: location.longitude,
        });
        const latitude = location.latitude;
        const longitude = location.longitude;
        const temperatureUnit = submittedRequest.units === 'metric' ? 'celsius' : 'fahrenheit';
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${temperatureUnit}`;
        const weatherResponse = await fetch(weatherUrl);
        if (!weatherResponse.ok) {
          throw new Error('Failed to fetch weather data');
        }
        const weatherData: ForecastResponse = await weatherResponse.json();
        setWeather({
          temperature: weatherData.current.temperature_2m,
          weatherCode: weatherData.current.weather_code,
        });
      } catch (caughtError) {
        if (caughtError instanceof Error) {
          setError(caughtError.message);
        } else {
          setError('Something went wrong.');
        }
      } finally {
        setIsLoading(false);
      }
    }
    fetchWeather();
  }, [submittedRequest]);

  useEffect(() => {
    setStoredLocations(savedLocations);
  }, [savedLocations, setStoredLocations]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedRequest({
      city: search,
      units: units,
    });
  }

  function handleSaveLocation() {
    if (!currentLocation || !submittedRequest) {
      return;
    }
    const alreadySaved = savedLocations.some(
      (location) =>
        location.latitude === currentLocation.latitude &&
        location.longitude === currentLocation.longitude,
    );
    if (alreadySaved) {
      return;
    }
    dispatch({
      type: 'ADD_LOCATION',
      location: {
        id: crypto.randomUUID(),
        name: currentLocation.name,
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        units: submittedRequest.units,
        status: 'idle',
      },
    });
  }

  return (
    <main className="app-container">
      <section className="top-card">
        <header className="dashboard-header">
          <h1>Weather Dashboard</h1>
        </header>

        <div className="section-divider"></div>

        <section className="search-section" aria-label="City search">
          <h2>Find your city</h2>

          <form onSubmit={handleSubmit}>
            <div className="search-row">
              <label className="visually-hidden" htmlFor="city-search">
                City
              </label>
              <input
                id="city-search"
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Enter city name..."
              />
              <button type="submit">Search</button>
            </div>

            <div className="units-row" aria-label="Temperature units">
              <button
                type="button"
                className="unit-button metric"
                aria-pressed={units === 'metric'}
                onClick={() => setUnits('metric')}
              >
                Metric °C
              </button>
              <button
                type="button"
                className="unit-button imperial"
                aria-pressed={units === 'imperial'}
                onClick={() => setUnits('imperial')}
              >
                Imperial °F
              </button>
            </div>
          </form>
        </section>
      </section>

      {/* <section className="results-card" aria-labelledby="results-heading">
        <h2 id="results-heading">Search results</h2>
        {isLoading && <p>Loading weather...</p>}
        {error && <p role="alert">{error}</p>}
        {submittedRequest ? (
          <>
            <p>{submittedRequest.city}</p>
          </>
        ) : (
          <p>Your weather information will appear here.</p>
        )}
        {weather && (
          <>
          <p>{weather.temperature}{' '}{submittedRequest?.units === 'metric' ? '°C' : '°F'}</p>
          <button className="save-button" type="button" onClick={handleSaveLocation}>Save</button>
          </>
        )}
      </section> */}

      <section className="results-card" aria-labelledby="results-heading">
        <h2 id="results-heading">Search results</h2>

        <div className="search-result-row">
          <div className="search-result-info">
            {submittedRequest ? (
              <p className="saved-location-name">{submittedRequest.city}</p>
            ) : (
              <p>Your weather information will appear here.</p>
            )}

            {isLoading && <p>Loading weather...</p>}
            {error && <p role="alert">{error}</p>}

            {weather && (
              <p className="saved-location-weather">
                {weather.temperature} {submittedRequest?.units === 'metric' ? '°C' : '°F'}
              </p>
            )}
          </div>

          {weather && (
            <button className="save-button" type="button" onClick={handleSaveLocation}>
              Save
            </button>
          )}
        </div>
      </section>

      <section className="saved-locations">
        <h2>Saved locations</h2>
        {savedLocations.map((location) => (
          <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
        ))}
      </section>
    </main>
  );
}
