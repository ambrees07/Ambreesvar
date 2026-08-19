import React from 'react';
import { motion } from 'framer-motion';

const wordVariants = {
  hidden: { opacity: 0.08 },
  visible: { opacity: 1 },
};

export function About() {
  const text = 'A developer working across data science, machine learning, web development, UI/UX design, and marketing automation — building bridges between raw data and intelligent digital experiences.';
  const words = text.split(' ');

  return (
    <motion.section id="about" className="section"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container">
        <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 500,
            color: 'var(--accent)', display: 'block', marginBottom: 'var(--space-xl)' }}>
          About
        </motion.span>

        <p style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
          lineHeight: 1.35, letterSpacing: '-0.01em', maxWidth: '800px', color: 'var(--text)',
        }}>
          {words.map((word, i) => (
            <motion.span key={i} variants={wordVariants} initial="hidden"
              whileInView="visible" viewport={{ once: false }}
              transition={{ delay: i * 0.035, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'inline-block', marginRight: '0.3em' }}>
              {word}
            </motion.span>
          ))}
        </p>

        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: '60px', height: '2px', background: 'var(--accent)', marginTop: 'var(--space-2xl)', transformOrigin: 'left' }} />
      </div>
    </motion.section>
  );
}
