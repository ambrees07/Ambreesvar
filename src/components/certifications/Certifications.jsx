import React from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../../data/content';

export function Certifications() {
  return (
    <motion.section className="section" style={{ paddingTop: 'var(--space-2xl)' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container">
        <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 500,
            color: 'var(--accent)', display: 'block', marginBottom: 'var(--space-lg)' }}>
          Credentials
        </motion.span>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 'var(--space-md)',
        }}>
          {certifications.map((cert, i) => (
            <motion.div key={cert} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'var(--bg-surface)', padding: 'var(--space-md) var(--space-lg)',
                display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
              }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-tertiary)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--text)' }}>
                {cert}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
