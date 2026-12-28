import { Outlet, NavLink, useLocation } from 'react-router';
import { useTheme } from '../context/useTheme';
import { CartDrawer } from '../components/CartDrawer/CartDrawer';

export function RootLayout() {
  const { theme, toggleTheme } = useTheme();

  const location = useLocation();

  return (
    <main data-theme={theme}>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/catalog">Catalog</NavLink>
      </nav>
      <button type="button" onClick={toggleTheme}>
        {theme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
      </button>
      <CartDrawer key={location.pathname} />
      <Outlet />
    </main>
  );
}
