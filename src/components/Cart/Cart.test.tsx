import { render, screen, fireEvent } from '@testing-library/react';
import { Cart } from './Cart';
import { useShopState } from '../../store/shop-store';
import type { Product } from '../../types/products';

const mockProduct: Product = {
  id: 1,
  title: 'Test Bag',
  price: 20,
  description: 'Test description',
  category: 'accessories',
  image: 'test.webp',
  rating: { rate: 4.5, count: 10 },
};
describe('Cart', () => {
  it('does not render when closed', () => {
    render(<Cart isOpen={false} onClose={vi.fn()} />);

    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });
  it('displays cart items and totals', () => {
    // Arrange
    useShopState.setState({
      products: [mockProduct],
      cart: [{ id: 1, quantity: 2 }],
    });

    render(<Cart isOpen={true} onClose={vi.fn()} />);

    expect(screen.getByText('Total items: 2')).toBeInTheDocument();
    expect(screen.getByText('Total price: $40.00')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: mockProduct.title })).toBeInTheDocument();
  });
  it('calls onClose when clicked', () => {
    // Arrange
    const onClose = vi.fn();

    render(<Cart isOpen={true} onClose={onClose} />);

    // Act
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
  it('updates quantity and totals when adding an item', () => {
    // Arrange
    useShopState.setState({
      products: [mockProduct],
      cart: [{ id: 1, quantity: 2 }],
    });

    render(<Cart isOpen={true} onClose={vi.fn()} />);

    // Act
    fireEvent.click(screen.getByRole('button', { name: 'Add to Cart' }));

    expect(screen.getByText('Total items: 3')).toBeInTheDocument();
    expect(screen.getByText('Total price: $60.00')).toBeInTheDocument();
  });
});
