import { useShopState } from '../../store/shop-store';
import { selectTotalQuantity } from '../../store/shop-selectors';
import { selectTotalPrice } from '../../store/shop-selectors';
import styles from './Cart.module.css';

type CartProps = {
  isOpen: boolean;
  onClose: () => void;
};
export function Cart(props: CartProps) {
  const cart = useShopState((state) => state.cart);
  const products = useShopState((state) => state.products);
  const removeItem = useShopState((state) => state.removeItem);
  const addItem = useShopState((state) => state.addItem);
  const decreaseQuantity = useShopState((state) => state.decreaseQuantity);
  const totalQuantity = useShopState(selectTotalQuantity);
  const totalPrice = useShopState(selectTotalPrice);
  if (!props.isOpen) {
    return null;
  }
  return (
    <div className={styles.overlay}>
      <section className={styles.drawer}>
        <button type="button" onClick={props.onClose}>
          Close
        </button>
        <h2>Your Cart</h2>
        <p>Total items: {totalQuantity}</p>
        <p>Total price: ${totalPrice.toFixed(2)}</p>
        {cart.map((item) => {
          const product = products.find((p) => p.id === item.id);
          if (!product) {
            return null;
          }
          const imagePath = `${import.meta.env.BASE_URL}images/cart/product-${String(item.id).padStart(2, '0')}.webp`;
          return (
            <div key={item.id} className={styles.cartItem}>
              <p>Product: {product.title}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Unit price: ${product.price.toFixed(2)}</p>
              <p>Subtotal: ${(product.price * item.quantity).toFixed(2)}</p>
              <img src={imagePath} alt={product.title} className={styles.productImage} />
              <button type="button" onClick={() => addItem(item.id)}>
                Add to Cart
              </button>
              <button type="button" onClick={() => decreaseQuantity(item.id)}>
                Remove one
              </button>
              <button type="button" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </div>
          );
        })}
      </section>
    </div>
  );
}
