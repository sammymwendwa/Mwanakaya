import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    addItem(product, product.sizes[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link to={`/product/${product.id}`} className={styles.card}>
        <div className={styles.imageWrap}>
          <img src={product.image} alt={product.name} className={styles.img} />
          {product.tag && <span className={styles.tag}>{product.tag}</span>}

          <motion.button
            className={`${styles.quickAdd} ${added ? styles.added : ''}`}
            onClick={handleQuickAdd}
            whileTap={{ scale: 0.93 }}
          >
            <ShoppingBag size={14} strokeWidth={1.5} />
            <span>{added ? 'Added!' : 'Quick Add'}</span>
          </motion.button>
        </div>

        <div className={styles.info}>
          <div className={styles.category}>{product.category}</div>
          <h3 className={styles.name}>{product.name}</h3>
          <div className={styles.price}>KES {product.price.toLocaleString()}</div>
        </div>
      </Link>
    </motion.div>
  );
}
