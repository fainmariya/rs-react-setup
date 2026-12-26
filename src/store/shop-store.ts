import { getProducts } from '../api/products-api';
import type { CartItem } from '../types/cart';
import type { Product } from '../types/products';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ShopState {
  products: Product[];
  cart: CartItem[];
  isLoading: boolean;
  error: null | string;
  loadProducts: () => Promise<void>;
  addItem: (id: number) => void;
  removeItem: (id: number) => void;
  decreaseQuantity: (id: number) => void;
}
export const useShopState = create<ShopState>()(
  persist(
    (set, get) => ({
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
      addItem(id) {
        set((state) => {
          const existingItem = state.cart.find((item) => item.id === id);
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            };
          }

          return {
            cart: [...state.cart, { id, quantity: 1 }],
          };
        });
      },
      removeItem(id) {
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        }));
      },

      decreaseQuantity(id) {
        const existingItem = get().cart.find((item) => item.id === id);
        if (!existingItem) {
          return;
        }
        if (existingItem.quantity === 1) {
          get().removeItem(id);
          return;
        }
        if (existingItem.quantity > 1) {
          set((state) => ({
            cart: state.cart.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
            ),
          }));
        }
      },
    }),
    {
      name: 'mini-shop-cart',
      partialize: (state) => ({ cart: state.cart }),
    },
  ),
);
