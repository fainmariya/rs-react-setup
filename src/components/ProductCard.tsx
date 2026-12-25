import type { Product } from '../types/products';

export interface ProductCardProps {
  product: Product;
}
export function ProductCard(props: ProductCardProps) {
  const titleProduct = props.product.title;
  const priceProduct = props.product.price;
  const imagePath = `${import.meta.env.BASE_URL}images/products/product-${String(props.product.id).padStart(2, '0')}.webp`;

  return (
    <article>
      <h2>{titleProduct}</h2>
      <p>{priceProduct}$</p>
      <img src={imagePath} alt={titleProduct}></img>
    </article>
  );
}
