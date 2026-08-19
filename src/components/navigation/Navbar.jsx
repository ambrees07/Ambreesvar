import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { identity, navLinks } from '../../data/content';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map(l => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection('#' + entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );
    sections.forEach(s => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          padding: '0 var(--gutter)', height: '60px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: scrolled ? 'rgba(250, 250, 248, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px) saturate(1.2)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
          transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
        }}
      >
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text)', letterSpacing: '0.02em' }}>
          {identity.fullName}
        </a>

        <div className="nav-desktop" style={{ display: 'flex', gap: 'var(--space-xl)', alignItems: 'center' }}>
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={(e) => handleClick(e, link.href)}
              style={{
                fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', fontWeight: 500,
                color: activeSection === link.href ? 'var(--accent)' : 'var(--text-secondary)',
                transition: 'color 0.3s', position: 'relative', paddingBottom: '4px',
                borderBottom: activeSection === link.href ? '2px solid var(--accent)' : '2px solid transparent',
              }}>
              {link.label}
            </a>
          ))}
        </div>

        <button className="nav-mobile-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"
          style={{ display: 'none', flexDirection: 'column', gap: '5px', padding: '8px', background: 'none', border: 'none' }}>
          <motion.span animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            style={{ width: 22, height: 1.5, background: 'var(--text)', display: 'block' }} />
          <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            style={{ width: 22, height: 1.5, background: 'var(--text)', display: 'block' }} />
          <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            style={{ width: 22, height: 1.5, background: 'var(--text)', display: 'block' }} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 99, background: 'rgba(250, 250, 248, 0.97)',
              backdropFilter: 'blur(20px)', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2xl)',
            }}>
            {navLinks.map((link, i) => (
              <motion.a key={link.href} href={link.href} onClick={(e) => handleClick(e, link.href)}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-4xl)', color: 'var(--text)' }}>
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
