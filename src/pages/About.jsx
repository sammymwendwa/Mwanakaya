import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import styles from './About.module.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay, ease: [0.25, 0.1, 0.25, 1] },
});

export default function About() {
  return (
    <div className={styles.page}>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.span className={styles.eyebrow} {...fadeUp(0.1)}>Our Story</motion.span>
          <motion.h1 className={styles.heroTitle} {...fadeUp(0.25)}>
            Born from the<br /><em>soil of Africa.</em>
          </motion.h1>
        </div>
        <motion.div
          className={styles.heroImgWrap}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <img
            src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1400&q=80"
            alt="About hero"
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay} />
        </motion.div>
      </section>

      {/* Mission */}
      <section className={styles.mission}>
        <div className={styles.missionInner}>
          <motion.div className={styles.missionLeft} {...fadeUp(0.1)}>
            <span className={styles.eyebrow}>Who we are</span>
            <h2 className={styles.missionTitle}>Mwanakaya</h2>
          </motion.div>
          <motion.div className={styles.missionRight} {...fadeUp(0.2)}>
            <p>
              Mwanakaya (Swahili for <em>"child of the earth"</em>) is a Nairobi-born merch brand founded on a
              simple belief: African identity is worth wearing with pride. We create thoughtfully
              designed pieces that draw from the continent's rich visual heritage — Kente patterns,
              Adinkra symbols, Swahili script, baobab motifs — and translate them into garments
              for everyday life.
            </p>
            <p>
              Every collection is rooted in research and collaboration with local artists and
              communities. We are not a costume; we are a conversation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        {[
          {
            num: '01',
            title: 'Intentional Design',
            body: 'Every motif has a meaning. We research, consult, and design with cultural depth — never appropriating, always celebrating.',
          },
          {
            num: '02',
            title: 'Local Craft',
            body: 'We partner with artisans in Nairobi, Accra, and Lagos. Fair wages, safe workspaces, and a long-term commitment to craft.',
          },
          {
            num: '03',
            title: 'Sustainable Roots',
            body: 'Organic cotton, water-based inks, and minimal packaging. The land gave us this story — we protect it.',
          },
        ].map((v, i) => (
          <motion.div key={i} className={styles.value} {...fadeUp(i * 0.12)}>
            <span className={styles.valueNum}>{v.num}</span>
            <h3 className={styles.valueTitle}>{v.title}</h3>
            <p className={styles.valueBody}>{v.body}</p>
          </motion.div>
        ))}
      </section>

      {/* Team image / quote */}
      <section className={styles.quote}>
        <div className={styles.quoteImg}>
          <img
            src="https://images.unsplash.com/photo-1547119957-637f8679db1e?w=800&q=80"
            alt="Artisan"
          />
        </div>
        <motion.div className={styles.quoteText} {...fadeUp(0.1)}>
          <blockquote className={styles.blockquote}>
            "Africa is not a trend.<br />It is a <em>foundation.</em>"
          </blockquote>
          <cite className={styles.cite}>— Amara Osei, Founder</cite>
          <Link to="/shop" className={styles.cta}>
            Shop the Collection <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}
