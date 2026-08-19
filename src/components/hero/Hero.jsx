import React from 'react';
import { motion } from 'framer-motion';
import { identity } from '../../data/content';
import { useMousePosition } from '../../hooks/useMousePosition';

const charVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.2 + i * 0.03, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
};

function AnimatedText({ text, style }) {
  return (
    <span style={{ display: 'inline-block', overflow: 'hidden', whiteSpace: 'nowrap', ...style }}>
      {text.split('').map((char, i) => (
        <motion.span key={i} custom={i} variants={charVariants} initial="hidden" animate="visible"
          style={{ display: 'inline-block', willChange: 'transform' }}>
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const mouse = useMousePosition();
  const mouseXOffset = mouse.normalizedX * 12;
  const mouseYOffset = mouse.normalizedY * 12;

  return (
    <motion.section id="hero"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8 }}
      style={{ position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'var(--bg)' }}>
      
      {/* Subtle radial tint */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse at 30% 50%, rgba(79, 70, 229, 0.03) 0%, transparent 60%)',
      }} />

      <div className="container hero-layout" style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3xl)', width: '100%', paddingTop: '60px' }}>
        
        {/* Left: Text Content */}
        <div style={{ flex: '1', maxWidth: '600px', flexShrink: 0 }}>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 500,
              color: 'var(--accent)', marginBottom: 'var(--space-lg)', letterSpacing: '0.02em',
            }}>
            {identity.tagline}
          </motion.p>

          <h1 style={{ marginBottom: 'var(--space-lg)' }}>
            <AnimatedText text={identity.name} style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              lineHeight: 0.95, letterSpacing: '-0.03em', display: 'block', color: 'var(--text)',
            }} />
            <AnimatedText text={identity.lastName} style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              lineHeight: 0.95, letterSpacing: '-0.03em', display: 'block',
              color: 'var(--accent)',
            }} />
          </h1>

          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'var(--text-xl)', color: 'var(--text-secondary)',
              lineHeight: 1.6, marginBottom: 'var(--space-2xl)',
            }}>
            {identity.statement}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
            <a href="#work" className="btn-primary" onClick={(e) => {
              e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
            }}>Explore My Work</a>
            <a href={identity.resumeFile} download className="btn-ghost">View Resume</a>
          </motion.div>
        </div>

        {/* Right: Stunning Image Animation */}
        <div className="hero-visual" style={{ flex: '1', display: 'flex', justifyContent: 'center', position: 'relative', perspective: '1000px', alignItems: 'flex-end', alignSelf: 'stretch' }}>
          
          {/* Mouse tracking layer */}
          <motion.div
            animate={{ x: mouseXOffset, y: mouseYOffset, rotateX: mouseYOffset * -0.3, rotateY: mouseXOffset * 0.3 }}
            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            style={{ position: 'relative', width: '100%', maxWidth: '500px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginTop: 'auto' }}
          >
            {/* Ambient shadow/glow behind image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1.2 }}
              style={{
                position: 'absolute', top: '20%', bottom: '0', left: '10%', right: '10%',
                background: 'radial-gradient(ellipse, rgba(79, 70, 229, 0.15) 0%, transparent 60%)',
                zIndex: 0, filter: 'blur(30px)'
              }}
            />

            {/* Slow pop-up from right with cutout image */}
            <motion.div
              initial={{ opacity: 0, x: 60, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{
                duration: 1.4,
                delay: 0.6,
                ease: [0.16, 1, 0.3, 1]
              }}
              style={{ position: 'relative', zIndex: 1, width: '100%', overflow: 'visible', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.1))' }}
            >
              <img src="/profile-nobg.png" alt="Ambreesvar S" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} />
            </motion.div>

          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
        style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 500, color: 'var(--text-tertiary)', letterSpacing: '0.06em' }}>Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '1px', height: '20px', background: 'var(--text-tertiary)', opacity: 0.5 }} />
      </motion.div>
      
      <style>{`
        @media (max-width: 992px) {
          .hero-layout { flex-direction: column !important; justify-content: center !important; text-align: center; }
          .hero-layout > div { max-width: 100% !important; }
          .hero-visual { margin-top: 0; width: 100%; max-width: 400px; }
          .hero-layout .btn-primary, .hero-layout .btn-ghost { margin: 0 auto; }
          .hero-layout > div > div { justify-content: center; }
        }
      `}</style>
    </motion.section>
  );
}
