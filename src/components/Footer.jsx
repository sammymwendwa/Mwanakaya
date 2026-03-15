import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoText}>MWANAKAYA</span>
          </div>
          <p className={styles.tagline}>
            Wearing the continent.<br />
            Crafted with intention.
          </p>
        </div>

        <div className={styles.cols}>
          <div>
            <h4 className={styles.colTitle}>Shop</h4>
            <ul className={styles.colLinks}>
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/shop?cat=apparel">Apparel</Link></li>
              <li><Link to="/shop?cat=bags">Bags</Link></li>
              <li><Link to="/shop?cat=accessories">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={styles.colTitle}>Info</h4>
            <ul className={styles.colLinks}>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Returns</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.newsletter}>
          <h4 className={styles.colTitle}>Stay in the loop</h4>
          <p className={styles.newsletterText}>New drops. Stories. Straight to your inbox.</p>
          <div className={styles.inputRow}>
            <input type="email" placeholder="your@email.com" className={styles.input} />
            <button className={styles.subBtn}>→</button>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2025 Mwanakaya. All rights reserved.</span>
        <span>Made with love in Nairobi 🇰🇪</span>
      </div>
    </footer>
  );
}
