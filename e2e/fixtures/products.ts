import type { Product } from '../../src/types/products';

export const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Test Backpack',
    price: 20,
    description: 'Test description',
    category: 'accessories',
    image: 'product-01.webp',
    rating: { rate: 4.5, count: 10 },
  },
  {
    id: 2,
    title: 'Test T-shirt',
    price: 30,
    description: 'Test description',
    category: 'clothing',
    image: 'product-02.webp',
    rating: { rate: 4.8, count: 15 },
  },
];
