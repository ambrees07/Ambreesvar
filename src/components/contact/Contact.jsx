import React from 'react';
import { motion } from 'framer-motion';
import { identity } from '../../data/content';

export function Contact() {
  return (
    <motion.section id="contact" className="section" style={{ background: 'var(--bg-hero)' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: 'var(--space-4xl) var(--gutter)' }}>
        <motion.h2 initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 5rem)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 'var(--space-xl)' }}>
          Let's build<br />something intelligent.
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontSize: 'var(--text-lg)', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto var(--space-2xl)', lineHeight: 1.6 }}>
          Have an idea, opportunity, or project? Let's create something meaningful in automation, data, or web experiences.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: 'var(--space-3xl)' }}>
          <a href={`mailto:${identity.email}`} className="btn-primary">
            Start a Conversation
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-2xl)', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.06em', color: 'var(--text-tertiary)' }}>
          <span>{identity.email}</span>
          <span>{identity.phone}</span>
          <span>{identity.location}</span>
        </motion.div>
      </div>
    </motion.section>
  );
}
