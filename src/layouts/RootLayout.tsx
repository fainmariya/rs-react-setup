import { Outlet, NavLink, useLocation } from 'react-router';
import { useTheme } from '../context/useTheme';
import { CartDrawer } from '../components/CartDrawer/CartDrawer';
import styles from './RootLayout.module.css';

export function RootLayout() {
  const { theme, toggleTheme } = useTheme();

  const location = useLocation();

  return (
    <main data-theme={theme}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.logo}>
          MiniShop
        </NavLink>

        <nav className={styles.navigation}>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/catalog">Catalog</NavLink>
        </nav>

        <div className={styles.actions}>
          <button type="button" onClick={toggleTheme}>
            {theme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
          </button>

          <CartDrawer key={location.pathname} />
        </div>
      </header>

      <div className={styles.content}>
        <Outlet />
      </div>
    </main>
  );
}
