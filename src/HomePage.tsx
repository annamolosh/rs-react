import { Link } from 'react-router';

export function HomePage() {
  return (
    <div className="home-page">
      <h1>Character Catalog</h1>
      <p>
        Explore characters from the Rick and Morty universe. Browse a paginated list, search for
        your favorite characters, and open their profiles to discover more details.
      </p>
      <p>
        This application is built with React and React Router, demonstrating client-side routing,
        nested layouts, and URL-based navigation.
      </p>
      <h2>Ready to explore?</h2>
      <Link to="/characters">Explore Characters</Link>
    </div>
  );
}
