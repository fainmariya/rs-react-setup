import { render, screen } from '@testing-library/react';
import { ProductList } from './ProductList';
import { useShopState } from '../../store/shop-store';
import { getProducts } from '../../api/products-api';
import type { Product } from '../../types/products';

vi.mock('../../api/products-api', () => ({
  getProducts: vi.fn(),
}));
const mockProduct: Product = {
  id: 1,
  title: 'Test Bag',
  price: 20,
  description: 'Test description',
  category: 'accessories',
  image: 'test.webp',
  rating: { rate: 4.5, count: 10 },
};
beforeEach(() => {
  vi.resetAllMocks();

  useShopState.setState({
    products: [],
    cart: [],
    isLoading: false,
    error: null,
  });

  useShopState.persist.clearStorage();
});

describe('ProductList', () => {
  it('renders products after successful loading', async () => {
    vi.mocked(getProducts).mockResolvedValue([mockProduct]);

    render(<ProductList />);

    expect(await screen.findByRole('heading', { name: mockProduct.title })).toBeInTheDocument();
    expect(screen.getByText('Products: 1')).toBeInTheDocument();
  });
  it('displays loading state', () => {
    vi.mocked(getProducts).mockReturnValue(
      new Promise<Product[]>(() => {
        // Intentionally pending
      }),
    );

    render(<ProductList />);

    expect(screen.getByText('Loading products...')).toBeInTheDocument();
  });
  it('displays error message when loading fails', async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error('Network error'));

    render(<ProductList />);

    const alert = await screen.findByRole('alert');

    expect(alert).toHaveTextContent('Network error');
  });
});
