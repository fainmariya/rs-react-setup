import { useShopState } from '../store/shop-store';
import { useEffect } from 'react';

export function ProductList() {
  const productList = useShopState((state) => state.products);
  const loadProducts = useShopState((state) => state.loadProducts);
  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);
  return <p>Products: {productList.length}</p>;
}
