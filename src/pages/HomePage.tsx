import { Link } from 'react-router';
export function HomePage() {
  return (
    <>
      <h1>Every character has a story.</h1>
      <p>
        Discover fascinating characters, explore their worlds, and uncover the details that make
        each of them unique. Your next favorite character is just a click away.
      </p>
      <Link to="/catalog?name=&page=1">Explore the catalog →</Link>
    </>
  );
}
