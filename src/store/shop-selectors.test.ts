import { selectTotalQuantity, selectTotalPrice } from './shop-selectors';
import { useShopState } from './shop-store';

describe('Shop selectors', () => {
  it('calculates total cart quantity', () => {
    const state = {
      ...useShopState.getInitialState(),
      cart: [
        { id: 1, quantity: 2 },
        { id: 2, quantity: 3 },
      ],
    };

    expect(selectTotalQuantity(state)).toBe(5);
  });
  it('calculates total cart price', () => {
    const state = {
      ...useShopState.getInitialState(),
      products: [
        {
          id: 1,
          title: 'T-shirt',
          price: 20.5,
          description: 'Test product',
          category: 'clothing',
          image: 'product-01.webp',
          rating: { rate: 4.5, count: 10 },
        },
        {
          id: 2,
          title: 'Bag',
          price: 10.25,
          description: 'Test product',
          category: 'accessories',
          image: 'product-02.webp',
          rating: { rate: 4.2, count: 15 },
        },
      ],
      cart: [
        { id: 1, quantity: 2 },
        { id: 2, quantity: 3 },
      ],
    };

    expect(selectTotalPrice(state)).toBe(71.75);
  });
  it('ignores cart items missing from products', () => {
    const state = {
      ...useShopState.getInitialState(),
      products: [],
      cart: [{ id: 99, quantity: 2 }],
    };

    expect(selectTotalQuantity(state)).toBe(2);
    expect(selectTotalPrice(state)).toBe(0);
  });
  it('returns zero for an empty cart', () => {
    const state = {
      ...useShopState.getInitialState(),
      cart: [],
    };

    expect(selectTotalQuantity(state)).toBe(0);
    expect(selectTotalPrice(state)).toBe(0);
  });
});
