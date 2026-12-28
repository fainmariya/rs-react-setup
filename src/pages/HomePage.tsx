import { Link } from 'react-router';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.heading}>Welcome to MiniShop</h1>

        <h2 className={styles.subtitle}>Discover our collection</h2>

        <Link to="/catalog" className={styles.link}>
          Shop the collection
        </Link>
      </div>

      <img
        className={styles.image}
        src={`${import.meta.env.BASE_URL}images/products/product-01.webp`}
        alt="Backpack from our collection"
      />
    </div>
  );
}
