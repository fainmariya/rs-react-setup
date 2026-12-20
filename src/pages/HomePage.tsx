import { Link } from 'react-router';
import './HomePage.css';

export function HomePage() {
  return (
    <div className="home">
      <section className="home__hero">
        <p className="home__eyebrow">Explore the multiverse</p>

        <h1 className="home__title">
          Every character
          <br />
          has a <span>story.</span>
        </h1>

        <p className="home__description">
          Discover fascinating characters, explore their worlds, and uncover the details that make
          each of them unique. Your next favorite character is just a click away.
        </p>

        <Link className="home__button" to="/catalog?name=&page=1">
          Explore the catalog →
        </Link>
      </section>
    </div>
  );
}
