import { Link } from 'react-router';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <div className="not-found">
      <section className="not-found__hero">
        <p className="not-found__eyebrow">Error / Page not found</p>

        <h1 className="not-found__title">
          4<span>0</span>4
        </h1>

        <h2 className="not-found__subtitle">Lost in another universe?</h2>

        <p className="not-found__description">
          {"The page you're looking for seems to have disappeared."}
        </p>
      </section>

      <section className="not-found__bottom">
        <div className="not-found__content">
          <p>{"Let's get you back on track."}</p>

          <div className="not-found__actions">
            <Link className="not-found__button" to="/catalog?name=&page=1">
              Back to characters →
            </Link>

            <Link className="not-found__link" to="/">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
