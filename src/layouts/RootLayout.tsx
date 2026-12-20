import { Outlet, NavLink, Link, useLocation } from 'react-router';
import './RootLayout.css';

export function RootLayout() {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  return (
    <>
      <header className="header">
        <div className="header__container">
          <Link to="/" className="header__logo">
            <span className="header__logo-dot" />
            Multiverse Index
          </Link>

          <nav className="header__nav" aria-label="Main navigation">
            <NavLink to="/" end className="header__link">
              Home
            </NavLink>
            <NavLink to="/catalog?name=&page=1" className="header__link">
              Catalog
            </NavLink>
            <NavLink to="/about" className="header__link">
              About
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className={`footer${isHomePage ? ' footer--dark' : ''}`}>
        <div className="footer__container">
          <div>
            <p className="footer__eyebrow">Developed by</p>
            <h2 className="footer__author">Mariya Fain</h2>
          </div>
          <div className="footer__links">
            <a className="footer__github" href="https://github.com/fainmariya">
              GitHub ↗
            </a>
            <a className="footer__school" href="https://rs.school/courses/reactjs">
              RS School React →
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
