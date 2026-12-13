import './App.css';
import { useState, type SubmitEvent } from 'react';
type Units = 'metric' | 'imperial';
type SubmittedRequest = {
  city: string;
  units: Units;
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
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedRequest({
      city: search,
      units: units,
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

      <section className="results-card" aria-labelledby="results-heading">
        <h2 id="results-heading">Search results</h2>
        {submittedRequest ? (
          <>
            <p>City: {submittedRequest.city}</p>
            <p>Units: {submittedRequest.units}</p>
          </>
        ) : (
          <p>Your weather information will appear here.</p>
        )}
      </section>
    </main>
  );
}
