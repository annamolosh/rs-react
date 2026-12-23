export function AboutPage() {
  return (
    <div className="about-page">
      <h1>About</h1>

      <div className="about-card">
        <h2>About the author</h2>
        <p>Hi! I&apos;m Anna, a student of the Rolling Scopes School React course.</p>
      </div>

      <div className="about-card">
        <h2>About the project</h2>
        <p>
          This project was created as part of the React course assignment. It demonstrates React
          Router, nested routes and character details.
        </p>

        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
          Rolling Scopes School — React Course
        </a>
      </div>
    </div>
  );
}
