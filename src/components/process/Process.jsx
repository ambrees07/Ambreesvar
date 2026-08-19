import React from 'react';
import { motion } from 'framer-motion';
import { process } from '../../data/content';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const lineVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { duration: 0.6, ease: 'easeInOut' } }
};

export function Process() {
  return (
    <motion.section className="section" style={{ overflow: 'hidden' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 500,
            color: 'var(--accent)', display: 'block', marginBottom: 'var(--space-lg)', textAlign: 'center' }}>
          Methodology
        </motion.span>

        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: 'var(--space-5xl)', textAlign: 'center' }}>
          How I Think
        </motion.h2>

        {/* Scrollable single row container */}
        <motion.div 
          className="process-track"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexWrap: 'nowrap', gap: 0,
            overflowX: 'auto', paddingBottom: '32px', paddingTop: '16px', paddingLeft: 'var(--gutter)', paddingRight: 'var(--gutter)',
            margin: '0 auto', width: 'max-content', maxWidth: '100%',
            WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none'
          }}
        >
          {process.map((step, i) => (
            <React.Fragment key={step}>
              {/* Step Item */}
              <motion.div 
                variants={itemVariants}
                style={{ 
                  textAlign: 'center', 
                  padding: '0 var(--space-md)', 
                  flexShrink: 0,
                  position: 'relative',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-sm)'
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)',
                  letterSpacing: '0.12em', display: 'block', fontWeight: 600
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                
                <span style={{
                  fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                  color: 'var(--text)', letterSpacing: '-0.02em', lineHeight: 1,
                  display: 'block'
                }}>
                  {step}
                </span>

                {/* Subtle active indicator dot below the text */}
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5, type: 'spring' }}
                  viewport={{ once: false }}
                  style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-tertiary)', marginTop: '8px' }}
                />
              </motion.div>

              {/* Connecting Line */}
              {i < process.length - 1 && (
                <motion.div 
                  variants={lineVariants}
                  style={{ 
                    width: 'clamp(16px, 2vw, 40px)', height: '1px', 
                    background: 'linear-gradient(90deg, transparent, var(--border), transparent)', 
                    transformOrigin: 'left', flexShrink: 0 
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
      <style>{`
        .process-track::-webkit-scrollbar { display: none; }
      `}</style>
    </motion.section>
  );
}
