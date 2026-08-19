import React from 'react';
import { motion } from 'framer-motion';
import { identity } from '../../data/content';

export function Footer() {
  return (
    <footer style={{
      padding: 'var(--space-2xl) var(--gutter) var(--space-4xl)',
      textAlign: 'center', background: 'var(--bg)', position: 'relative', overflow: 'hidden',
    }}>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} style={{ position: 'relative' }}>
        
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)', letterSpacing: '-0.02em', margin: 0 }}>
          {identity.fullName}
        </h3>

      </motion.div>
    </footer>
  );
}
