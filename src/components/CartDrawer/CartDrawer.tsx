import { useState } from 'react';
import { Cart } from '../Cart/Cart';

export function CartDrawer() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsCartOpen(true)}>
        Open Cart
      </button>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
