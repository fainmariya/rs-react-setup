import { useState } from 'react';
import { Cart } from '../Cart/Cart';
import { useShopState } from '../../store/shop-store';
import { selectTotalQuantity } from '../../store/shop-selectors';

export function CartDrawer() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const totalQuantity = useShopState(selectTotalQuantity);
  return (
    <>
      <button type="button" onClick={() => setIsCartOpen(true)}>
        Open Cart ({totalQuantity})
      </button>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
