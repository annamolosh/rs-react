import { Outlet, Link } from 'react-router';
import './App.css';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function RootLayout() {
  return (
    <>
      <header>
        <nav>
          <a href="https://github.com/rolling-scopes-school/tasks/blob/master/react/modules/tasks/task-2-routing.md">
            Character Catalog
          </a>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/characters">Characters</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="main-footer">
        <ul>
          <li>
            <a href="https://github.com/annamolosh" target="_blank" rel="noopener noreferrer">
              Hanna Molash
            </a>
          </li>
          <li>
            <a href="https://rickandmortyapi.com">Powered by Rick and Morty API</a>
          </li>
        </ul>
      </footer>
    </>
  );
}
