import type { ShopState } from './shop-store';

export const selectTotalQuantity = (state: ShopState): number => {
  return state.cart.reduce((acc, item) => acc + item.quantity, 0);
};
export const selectTotalPrice = (state: ShopState): number => {
  return (
    state.cart.reduce((acc, item) => {
      const product = state.products.find((catalogProduct) => catalogProduct.id === item.id);
      if (!product) {
        return acc;
      }
      return acc + Math.round(product.price * 100) * item.quantity;
    }, 0) / 100
  );
};
