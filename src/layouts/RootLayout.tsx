import { Outlet, NavLink } from 'react-router';
export function RootLayout() {
  return (
    <>
      <header className="header">
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/catalog?name=&page=1">Catalog</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer"></footer>
    </>
  );
}
