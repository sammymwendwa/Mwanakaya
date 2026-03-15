import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../CartContext';
import styles from './Cart.module.css';

export default function Cart() {
  const { items, removeItem, updateQty, total, count } = useCart();

  return (
    <div className={styles.page}>
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Your Bag
        {count > 0 && <span className={styles.count}>{count} item{count !== 1 ? 's' : ''}</span>}
      </motion.h1>

      {items.length === 0 ? (
        <motion.div
          className={styles.empty}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <ShoppingBag size={48} strokeWidth={0.8} className={styles.emptyIcon} />
          <p>Your bag is empty.</p>
          <Link to="/shop" className={styles.emptyLink}>
            Continue Shopping <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </motion.div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.items}>
            <AnimatePresence>
              {items.map(item => (
                <motion.div
                  key={`${item.id}-${item.size}`}
                  className={styles.item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.35 }}
                  layout
                >
                  <Link to={`/product/${item.id}`} className={styles.itemImg}>
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <div className={styles.itemInfo}>
                    <div className={styles.itemTop}>
                      <div>
                        <span className={styles.itemCat}>{item.category}</span>
                        <h3 className={styles.itemName}>{item.name}</h3>
                        {item.size !== 'One Size' && (
                          <span className={styles.itemSize}>Size: {item.size}</span>
                        )}
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.id, item.size)}
                      >
                        <X size={15} strokeWidth={1.5} />
                      </button>
                    </div>
                    <div className={styles.itemBottom}>
                      <div className={styles.qty}>
                        <motion.button
                          className={styles.qtyBtn}
                          onClick={() => updateQty(item.id, item.size, item.qty - 1)}
                          whileTap={{ scale: 0.85 }}
                        >
                          <Minus size={12} strokeWidth={2} />
                        </motion.button>
                        <span className={styles.qtyNum}>{item.qty}</span>
                        <motion.button
                          className={styles.qtyBtn}
                          onClick={() => updateQty(item.id, item.size, item.qty + 1)}
                          whileTap={{ scale: 0.85 }}
                        >
                          <Plus size={12} strokeWidth={2} />
                        </motion.button>
                      </div>
                      <span className={styles.itemPrice}>
                        KES {(item.price * item.qty).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <motion.div
            className={styles.summary}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>KES {total.toLocaleString()}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span className={styles.shippingNote}>Calculated at checkout</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
              <span>Total</span>
              <span>KES {total.toLocaleString()}</span>
            </div>
            <motion.button
              className={styles.checkoutBtn}
              whileHover={{ gap: '16px' }}
              whileTap={{ scale: 0.98 }}
            >
              Proceed to Checkout
              <ArrowRight size={16} strokeWidth={1.5} />
            </motion.button>
            <Link to="/shop" className={styles.continueShopping}>
              ← Continue Shopping
            </Link>
          </motion.div>
        </div>
      )}
    </div>
  );
}
