import { useShopState } from '../../store/shop-store';
import type { Product } from '../../types/products';
import styles from './ProductCard.module.css';

export interface ProductCardProps {
  product: Product;
}
export function ProductCard(props: ProductCardProps) {
  const titleProduct = props.product.title;
  const priceProduct = props.product.price;
  const imagePath = `${import.meta.env.BASE_URL}images/products/product-${String(props.product.id).padStart(2, '0')}.webp`;
  const addItem = useShopState((state) => state.addItem);
  const quantity = useShopState(
    (state) => state.cart.find((item) => item.id === props.product.id)?.quantity ?? 0,
  );
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{titleProduct}</h2>

      <p className={styles.price}>{priceProduct}$</p>

      <img className={styles.image} src={imagePath} alt={titleProduct} />

      <button className={styles.button} type="button" onClick={() => addItem(props.product.id)}>
        Add to Cart
      </button>
      <output className={styles.cartStatus}>{quantity > 0 ? `✓ In cart: ${quantity}` : ''}</output>
    </article>
  );
}
