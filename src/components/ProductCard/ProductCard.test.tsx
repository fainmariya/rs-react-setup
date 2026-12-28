import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from './ProductCard';
import type { Product } from '../../types/products';
import { useShopState } from '../../store/shop-store';

const mockProduct: Product = {
  id: 1,
  title: 'Test Bag',
  price: 20,
  description: 'Test description',
  category: 'accessories',
  image: 'test.webp',
  rating: { rate: 4.5, count: 10 },
};
describe('ProductCard', () => {
  it('renders product information', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByRole('heading', { name: mockProduct.title })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add to Cart' })).toBeInTheDocument();
    expect(screen.getByText('20$')).toBeInTheDocument();

    expect(screen.getByRole('img', { name: mockProduct.title })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Add to Cart' })).toBeInTheDocument();
  });
  it('adds product to the cart', () => {
    useShopState.setState({ cart: [] });
    useShopState.persist.clearStorage();

    render(<ProductCard product={mockProduct} />);

    fireEvent.click(screen.getByRole('button', { name: 'Add to Cart' }));

    expect(useShopState.getState().cart).toEqual([{ id: 1, quantity: 1 }]);
  });
});
