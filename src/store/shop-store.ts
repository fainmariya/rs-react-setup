import { getProducts } from '../api/products-api';
import type { CartItem } from '../types/cart';
import type { Product } from '../types/products';
import { create } from 'zustand';

export interface ShopState {
  products: Product[];
  cart: CartItem[];
  isLoading: boolean;
  error: null | string;
  loadProducts: () => Promise<void>;
}
export const useShopState = create<ShopState>()((set) => ({
  products: [],
  cart: [],
  isLoading: false,
  error: null,
  async loadProducts() {
    set({ isLoading: true, error: null });
    try {
      const products = await getProducts();
      set({ products, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load products',
        isLoading: false,
      });
    }
  },
}));
