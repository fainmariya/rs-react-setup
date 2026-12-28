import { useShopState } from './shop-store';
import { getProducts } from '../api/products-api';
import type { Product } from '../types/products';

vi.mock('../api/products-api', () => ({
  getProducts: vi.fn(),
}));
beforeEach(() => {
  useShopState.setState({
    products: [],
    cart: [],
    isLoading: false,
    error: null,
  });

  useShopState.persist.clearStorage();
});

describe('Shop store: cart actions', () => {
  it('adds a new item to the cart', () => {
    useShopState.getState().addItem(1);

    expect(useShopState.getState().cart).toEqual([{ id: 1, quantity: 1 }]);
  });
  it('increases quantity when adding an existing item', () => {
    useShopState.getState().addItem(1);
    useShopState.getState().addItem(1);

    expect(useShopState.getState().cart).toEqual([{ id: 1, quantity: 2 }]);
  });
  it('removes an existing item', () => {
    useShopState.getState().addItem(1);
    useShopState.getState().addItem(2);
    useShopState.getState().removeItem(1);

    expect(useShopState.getState().cart).toEqual([{ id: 2, quantity: 1 }]);
  });
  it('ignores removal of a missing item', () => {
    useShopState.getState().addItem(1);
    useShopState.getState().removeItem(99);

    expect(useShopState.getState().cart).toEqual([{ id: 1, quantity: 1 }]);
  });
  it('decreases item quantity', () => {
    useShopState.getState().addItem(1);
    useShopState.getState().addItem(1);
    useShopState.getState().decreaseQuantity(1);

    expect(useShopState.getState().cart).toEqual([{ id: 1, quantity: 1 }]);
  });
  it('removes item when quantity reaches zero', () => {
    useShopState.getState().addItem(1);
    useShopState.getState().decreaseQuantity(1);

    expect(useShopState.getState().cart).toEqual([]);
  });
  it('ignores decreasing a missing item', () => {
    useShopState.getState().addItem(1);
    useShopState.getState().decreaseQuantity(99);

    expect(useShopState.getState().cart).toEqual([{ id: 1, quantity: 1 }]);
  });
});

describe('Shop store: product loading', () => {
  it('loads products successfully', async () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        title: 'Test T-shirt',
        price: 20,
        description: 'Test description',
        category: 'clothing',
        image: 'test.webp',
        rating: { rate: 4.5, count: 10 },
      },
    ];

    vi.mocked(getProducts).mockResolvedValue(mockProducts);
    await useShopState.getState().loadProducts();
    const state = useShopState.getState();

    expect(state.products).toEqual(mockProducts);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();
  });
  it('handles product loading error', async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error('Network error'));

    await useShopState.getState().loadProducts();

    const state = useShopState.getState();

    expect(state.products).toEqual([]);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBe('Network error');
  });
});
