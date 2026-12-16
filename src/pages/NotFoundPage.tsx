import { Link } from 'react-router';
export function NotFoundPage() {
  return (
    <>
      <h1>404</h1>
      <h2>Lost in another universe?</h2>
      <p>{"The page you're looking for seems to have disappeared. Let's get you back on track."}</p>
      <Link to="/">Back to Home →</Link>
    </>
  );
}
