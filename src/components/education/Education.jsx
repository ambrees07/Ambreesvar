import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../../data/content';

export function Education() {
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
          Education
        </motion.span>

        <div style={{ display: 'grid', gap: 'var(--space-xl)' }}>
          {education.map((edu, i) => (
            <motion.div key={edu.degree} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex', alignItems: 'baseline', gap: 'var(--space-lg)',
                paddingBottom: i < education.length - 1 ? 'var(--space-xl)' : 0,
                borderBottom: i < education.length - 1 ? '1px solid var(--border)' : 'none',
                flexWrap: 'wrap',
              }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: edu.primary ? 'var(--text-3xl)' : 'var(--text-xl)', color: 'var(--text)', flexShrink: 0, minWidth: '80px' }}>
                {edu.degree}
              </span>
              <div style={{ flex: 1, minWidth: '200px' }}>
                {edu.field && <p style={{ fontSize: 'var(--text-base)', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)' }}>{edu.field}</p>}
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', letterSpacing: '0.04em' }}>
                  {edu.institution}{edu.period && ` · ${edu.period}`}
                </p>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: edu.primary ? 'var(--accent)' : 'var(--text-secondary)', flexShrink: 0 }}>
                {edu.score}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
