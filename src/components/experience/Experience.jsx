import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../../data/content';

function ExperienceItem({ exp, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'grid', gridTemplateColumns: '180px 1fr',
        gap: 'var(--space-2xl)', paddingBottom: 'var(--space-3xl)',
        position: 'relative',
      }}
    >
      {/* Left: Date + timeline line */}
      <div style={{ position: 'relative' }}>
        <span style={{
          fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)',
          fontWeight: 500, color: 'var(--text-tertiary)',
        }}>
          {exp.period}
        </span>
        {/* Timeline dot */}
        <div style={{
          position: 'absolute', top: '6px', right: '-20px',
          width: '8px', height: '8px', borderRadius: '50%',
          background: exp.active ? 'var(--accent)' : 'var(--border)',
          border: '2px solid var(--bg)',
          boxShadow: exp.active ? '0 0 0 3px var(--accent-dim)' : 'none',
        }} />
      </div>

      {/* Right: Content */}
      <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: 'var(--space-xl)' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)',
          marginBottom: 'var(--space-xs)', color: 'var(--text)',
        }}>
          {exp.title}
        </h3>
        <p style={{
          fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--accent)',
          marginBottom: 'var(--space-lg)',
        }}>
          {exp.company}{exp.platform ? ` · ${exp.platform}` : ''}
        </p>

        {/* Capabilities */}
        <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
          {exp.capabilities.map(cap => (
            <div key={cap.label} style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'baseline' }}>
              <span style={{
                width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent)',
                flexShrink: 0, marginTop: '8px',
              }} />
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <motion.section id="experience" className="section"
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
          Experience
        </motion.span>

        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: 'var(--space-3xl)' }}>
          Professional Journey
        </motion.h2>

        <div>
          {experience.map((exp, i) => (
            <ExperienceItem key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #experience [style*="grid-template-columns: 180px"] {
            grid-template-columns: 1fr !important;
            gap: var(--space-md) !important;
          }
        }
      `}</style>
    </motion.section>
  );
}
