import { useState } from 'react';
import { Cart } from '../Cart/Cart';
import { useShopState } from '../../store/shop-store';
import { selectTotalQuantity } from '../../store/shop-selectors';

export function CartDrawer() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const totalQuantity = useShopState(selectTotalQuantity);
  const handleOpenCart = () => {
    const { cart, products, isLoading, loadProducts } = useShopState.getState();

    if (cart.length > 0 && products.length === 0 && !isLoading) {
      void loadProducts();
    }

    setIsCartOpen(true);
  };
  return (
    <>
      <button type="button" onClick={handleOpenCart}>
        Open Cart ({totalQuantity})
      </button>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
