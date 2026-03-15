import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Instagram, Twitter } from 'lucide-react';
import styles from './Contact.module.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] },
});

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <div className={styles.page}>

      <div className={styles.header}>
        <motion.span className={styles.eyebrow} {...fadeUp(0.1)}>Get in touch</motion.span>
        <motion.h1 className={styles.title} {...fadeUp(0.2)}>
          Let's talk,<br /><em>karibu.</em>
        </motion.h1>
      </div>

      <div className={styles.layout}>
        {/* Info */}
        <motion.div className={styles.info} {...fadeUp(0.1)}>
          <div className={styles.infoItem}>
            <MapPin size={18} strokeWidth={1.5} className={styles.infoIcon} />
            <div>
              <h3 className={styles.infoLabel}>Find us</h3>
              <p>Westlands, Nairobi<br />Kenya</p>
            </div>
          </div>
          <div className={styles.infoItem}>
            <Mail size={18} strokeWidth={1.5} className={styles.infoIcon} />
            <div>
              <h3 className={styles.infoLabel}>Email</h3>
              <a href="mailto:hello@mwanakaya.com">hello@mwanakaya.com</a>
            </div>
          </div>

          <div className={styles.social}>
            <span className={styles.infoLabel}>Follow us</span>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink}>
                <Instagram size={18} strokeWidth={1.5} />
                <span>@mwanakaya</span>
              </a>
              <a href="#" className={styles.socialLink}>
                <Twitter size={18} strokeWidth={1.5} />
                <span>@mwanakaya</span>
              </a>
            </div>
          </div>

          <div className={styles.hours}>
            <h3 className={styles.infoLabel}>Store Hours</h3>
            <p>Mon – Fri: 9am – 6pm EAT</p>
            <p>Sat: 10am – 4pm EAT</p>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div className={styles.formWrap} {...fadeUp(0.2)}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                className={styles.thanks}
                key="thanks"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <span className={styles.thanksEmoji}>✦</span>
                <h2 className={styles.thanksTitle}>Asante sana!</h2>
                <p>Your message has been received. We'll get back to you within 24 hours.</p>
                <button className={styles.resetBtn} onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}>
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className={styles.form}
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {[
                  { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Amara Osei' },
                  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
                ].map(field => (
                  <div key={field.name} className={`${styles.field} ${focused === field.name ? styles.fieldFocused : ''}`}>
                    <label className={styles.label}>{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handle}
                      onFocus={() => setFocused(field.name)}
                      onBlur={() => setFocused(null)}
                      placeholder={field.placeholder}
                      className={styles.input}
                      required
                    />
                  </div>
                ))}
                <div className={`${styles.field} ${focused === 'message' ? styles.fieldFocused : ''}`}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handle}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    placeholder="Tell us what's on your mind..."
                    className={styles.textarea}
                    rows={5}
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  className={styles.submitBtn}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
