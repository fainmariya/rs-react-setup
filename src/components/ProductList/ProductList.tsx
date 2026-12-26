import { useShopState } from '../../store/shop-store';
import { useEffect } from 'react';
import { ProductCard } from '../ProductCard/ProductCard';

export function ProductList() {
  const productList = useShopState((state) => state.products);
  const loadProducts = useShopState((state) => state.loadProducts);
  const isLoading = useShopState((state) => state.isLoading);
  const error = useShopState((state) => state.error);
  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);
  if (isLoading === true) {
    return <p>Loading products...</p>;
  }
  if (error !== null) {
    return <p role="alert">{error}</p>;
  }
  return (
    <>
      <p>Products: {productList.length}</p>;
      <section>
        {productList.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  );
}
