import { Link } from 'react-router';

export function NotFound() {
  return (
    <div className="home-page">
      <h1>Sorry</h1>
      <p>This page does not exist.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}
