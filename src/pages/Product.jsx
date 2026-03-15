import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronDown, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../CartContext';
import ProductCard from '../components/ProductCard';
import styles from './Product.module.css';

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addItem } = useCart();
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  if (!product) return <div className={styles.notFound}>Product not found.</div>;

  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 1500);
      return;
    }
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/shop" className={styles.back}>
          <ArrowLeft size={14} strokeWidth={1.5} /> Back to Shop
        </Link>
      </div>

      <div className={styles.layout}>
        {/* Images */}
        <div className={styles.images}>
          <div className={styles.mainImg}>
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImg}
                src={product.images[activeImg]}
                alt={product.name}
                className={styles.img}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
              />
            </AnimatePresence>
          </div>
          {product.images.length > 1 && (
            <div className={styles.thumbs}>
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`${styles.thumb} ${activeImg === i ? styles.thumbActive : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <motion.div
          className={styles.info}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.price}>KES {product.price.toLocaleString()}</p>

          <p className={styles.description}>{product.description}</p>

          {/* Size selector */}
          {product.sizes[0] !== 'One Size' && (
            <div className={styles.sizes}>
              <div className={styles.sizeLabel}>
                <span>Size</span>
                {sizeError && (
                  <motion.span
                    className={styles.sizeError}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  >
                    Please select a size
                  </motion.span>
                )}
              </div>
              <div className={styles.sizeGrid}>
                {product.sizes.map(s => (
                  <motion.button
                    key={s}
                    className={`${styles.sizeBtn} ${selectedSize === s ? styles.sizeBtnActive : ''}`}
                    onClick={() => setSelectedSize(s)}
                    whileTap={{ scale: 0.94 }}
                  >
                    {s}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          <motion.button
            className={`${styles.addBtn} ${added ? styles.addBtnAdded : ''}`}
            onClick={handleAdd}
            whileTap={{ scale: 0.98 }}
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {added ? 'Added to Bag!' : 'Add to Bag'}
          </motion.button>

          {/* Details accordion */}
          <div className={styles.accordion}>
            <button className={styles.accordionHead} onClick={() => setDetailsOpen(v => !v)}>
              <span>Product Details</span>
              <motion.div animate={{ rotate: detailsOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                <ChevronDown size={16} strokeWidth={1.5} />
              </motion.div>
            </button>
            <AnimatePresence>
              {detailsOpen && (
                <motion.ul
                  className={styles.detailList}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {product.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className={styles.related}>
          <h2 className={styles.relatedTitle}>You may also like</h2>
          <div className={styles.relatedGrid}>
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
