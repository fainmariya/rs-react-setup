import { useShopState } from '../../store/shop-store';
import type { Product } from '../../types/products';

export interface ProductCardProps {
  product: Product;
}
export function ProductCard(props: ProductCardProps) {
  const titleProduct = props.product.title;
  const priceProduct = props.product.price;
  const imagePath = `${import.meta.env.BASE_URL}images/products/product-${String(props.product.id).padStart(2, '0')}.webp`;
  const addItem = useShopState((state) => state.addItem);
  return (
    <article>
      <h2>{titleProduct}</h2>
      <p>{priceProduct}$</p>
      <img src={imagePath} alt={titleProduct}></img>
      <button type="button" onClick={() => addItem(props.product.id)}>
        Add to Cart
      </button>
    </article>
  );
}
