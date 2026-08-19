import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

export const Hero = () => {
  return (
    <section className="section-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ width: '100%', maxWidth: '800px' }}
      >
        <h2 style={{ fontSize: '1.2rem', color: 'var(--color-primary)', marginBottom: 'var(--space-md)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Portfolio
        </h2>
        
        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', marginBottom: 'var(--space-md)', lineHeight: 1.1 }}>
          Hi, I'm <br className="mobile-break" />
          <TypeAnimation
            sequence={[
              'Ambreesvar S.', 1000
            ]}
            wrapper="span"
            speed={40}
            className="text-gradient"
            cursor={true}
            repeat={0}
            style={{ display: 'inline-block' }}
          />
        </h1>
        
        <p style={{ fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', color: 'var(--color-muted-foreground)', maxWidth: '650px', marginBottom: 'var(--space-xl)', lineHeight: 1.6 }}>
          Marketing Automation Trainee. Driving digital business outcomes through intelligent automation and responsive web interfaces.
        </p>

        <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
          <a href="/Ambreesvar_S_Resume.pdf" download="Ambreesvar_S_Resume.pdf" className="btn-primary" style={{ textDecoration: 'none' }}>
            Download Resume <Download size={20} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
