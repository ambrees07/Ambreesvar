import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../../data/content';

export function SkillEcosystem() {
  return (
    <motion.section id="skills" className="section" style={{ background: 'var(--bg-elevated)' }}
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
          Technical Stack
        </motion.span>

        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: 'var(--space-4xl)' }}>
          Core Competencies
        </motion.h2>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--space-3xl) var(--space-2xl)',
        }}>
          {skills.domains.map((domain, index) => (
            <motion.div key={domain.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--text-lg)', fontWeight: 600,
                color: 'var(--text)', marginBottom: 'var(--space-lg)', paddingBottom: 'var(--space-xs)',
                borderBottom: '1px solid var(--border)'
              }}>
                {domain.label}
              </h3>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 'var(--space-sm)' }}>
                {domain.items.map(item => (
                  <li key={item} style={{
                    fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--text-secondary)',
                    display: 'flex', alignItems: 'center', gap: 'var(--space-sm)'
                  }}>
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-dim)' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
