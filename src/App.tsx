/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { ProductList } from './components/ProductList/ProductList';
import { Cart } from './components/Cart/Cart';
import { useState } from 'react';
import { useTheme } from './context/useTheme';

export function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  return (
    <main data-theme={theme}>
      <h1>Mini-shop — start here</h1>
      <button type="button" onClick={() => setIsCartOpen(true)}>
        Open Cart
      </button>
      <button type="button" onClick={toggleTheme}>
        {theme}
      </button>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <ProductList />
    </main>
  );
}
