import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import styles from './Home.module.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
});

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <div className={styles.page}>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <img
            src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=1400&q=80"
            alt="Hero"
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className={styles.heroContent}>
          <motion.span className={styles.heroEyebrow} {...fadeUp(0.2)}>
            New Collection — 2025
          </motion.span>
          <motion.h1 className={styles.heroTitle} {...fadeUp(0.35)}>
            Wear the<br />
            <em>Continent.</em>
          </motion.h1>
          <motion.p className={styles.heroSub} {...fadeUp(0.5)}>
            Merch rooted in African culture.<br />Crafted for everyday wear.
          </motion.p>
          <motion.div {...fadeUp(0.65)}>
            <Link to="/shop" className={styles.heroBtn}>
              Shop the Collection
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          className={styles.heroScroll}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <span className={styles.scrollLine} />
          <span>Scroll</span>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className={styles.marqueeWrap}>
        <div className={styles.marquee}>
          {['Ubuntu', 'Harambee', 'Sankofa', 'Umoja', 'Asante', 'Karibu', 'Ubuntu', 'Harambee', 'Sankofa', 'Umoja', 'Asante', 'Karibu'].map((w, i) => (
            <span key={i} className={styles.marqueeItem}>
              {w} <span className={styles.marqueeDot}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <motion.h2
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Pieces
          </motion.h2>
          <Link to="/shop" className={styles.seeAll}>
            See all <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        <div className={styles.grid}>
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Story Banner */}
      <section className={styles.story}>
        <div className={styles.storyImg}>
          <img
            src="https://images.unsplash.com/photo-1508847154043-be5407fcaa5a?w=800&q=80"
            alt="Craft"
          />
        </div>
        <div className={styles.storyText}>
          <motion.span
            className={styles.storyEyebrow}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Story
          </motion.span>
          <motion.h2
            className={styles.storyTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Made from the heart of Africa
          </motion.h2>
          <motion.p
            className={styles.storyBody}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Every piece in our collection draws from the rich visual language of African art,
            pattern, and philosophy. We collaborate with local artisans and use ethically
            sourced materials to create garments that mean something — to you and to the continent.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/about" className={styles.storyLink}>
              Learn more <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Values strip */}
      <section className={styles.values}>
        {[
          { num: '100%', label: 'Organic Materials' },
          { num: 'Local', label: 'Artisan Made' },
          { num: 'Zero', label: 'Fast Fashion' },
          { num: 'Pan', label: 'African Inspired' },
        ].map((v, i) => (
          <motion.div
            key={i}
            className={styles.value}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <span className={styles.valueNum}>{v.num}</span>
            <span className={styles.valueLabel}>{v.label}</span>
          </motion.div>
        ))}
      </section>

    </div>
  );
}
