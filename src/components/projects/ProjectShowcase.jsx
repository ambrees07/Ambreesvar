import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects } from '../../data/content';

function Waveform({ active }) {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);

    let t = 0;
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      for (let layer = 0; layer < 2; layer++) {
        ctx.beginPath();
        ctx.strokeStyle = layer === 0 ? '#4F46E5' : '#06B6D4';
        ctx.lineWidth = layer === 0 ? 1.5 : 1;
        ctx.globalAlpha = layer === 0 ? 0.8 : 0.3;
        
        const amp = (h * 0.3) / (layer + 1);
        const freq = 0.012 + layer * 0.005;
        const speed = 0.015 + layer * 0.01;
        
        for (let x = 0; x < w; x++) {
          const y = h / 2 + Math.sin(x * freq + t * speed) * amp * Math.sin(x * 0.003 + t * 0.004);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      t++;
      if (active) frameRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [active]);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '240px', display: 'block' }} />;
}

function RainParticles({ active }) {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);

    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    const drops = Array.from({ length: 40 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      speed: 0.5 + Math.random() * 2,
      length: 6 + Math.random() * 12,
      opacity: 0.1 + Math.random() * 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      drops.forEach(d => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(79, 70, 229, ${d.opacity})`;
        ctx.lineWidth = 1;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - Math.random(), d.y + d.length);
        ctx.stroke();
        d.y += d.speed;
        if (d.y > h) {
          d.y = -d.length;
          d.x = Math.random() * w;
        }
      });
      if (active) frameRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [active]);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '240px', display: 'block' }} />;
}

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)',
        borderBottom: '1px solid var(--border)',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: 'var(--space-4xl)', alignItems: 'center'
      }}
    >
      <div style={{ order: index % 2 === 0 ? 1 : 2 }}>
        <span className="label-mono" style={{ display: 'block', marginBottom: 'var(--space-md)', color: 'var(--text-tertiary)' }}>
          Project {project.number}
        </span>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: 'var(--space-xs)', color: 'var(--text)' }}>
          {project.title}
        </h3>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.04em', marginBottom: 'var(--space-lg)' }}>
          {project.subtitle}
        </p>
        <p style={{ fontSize: 'var(--text-lg)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-2xl)' }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', gap: 'var(--space-2xl)', flexWrap: 'wrap', marginBottom: 'var(--space-2xl)' }}>
          {project.stats.map(stat => (
            <div key={stat.label}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', color: 'var(--text)', display: 'block', lineHeight: 1.1 }}>
                {stat.value}
              </span>
              <span className="label-mono" style={{ marginTop: 'var(--space-xs)', display: 'block' }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
          {project.tech.map(t => (
            <span key={t} style={{
              fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.04em',
              color: 'var(--text-secondary)', padding: '6px 12px', background: 'var(--bg-elevated)',
              borderRadius: 'var(--radius-sm)'
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div style={{
        order: index % 2 === 0 ? 2 : 1,
        background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)', padding: 'var(--space-xl)',
        boxShadow: 'var(--shadow-sm)', transition: 'box-shadow var(--duration-base) var(--ease-out)',
        cursor: 'pointer'
      }} className="project-visual">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-lg)' }}>
          <span className="label-mono">{index === 0 ? 'Audio Waveform Analysis' : 'Meteorological Data'}</span>
          <span className="label-mono" style={{ color: 'var(--accent)' }}>Live Data</span>
        </div>
        
        {index === 0 ? <Waveform active={isInView} /> : <RainParticles active={isInView} />}
      </div>
      
      <style>{`
        .project-visual:hover { box-shadow: var(--shadow-md); }
      `}</style>
    </motion.div>
  );
}

export function Projects() {
  return (
    <motion.section id="work" className="section"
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
          Selected Work
        </motion.span>

        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: 'var(--space-2xl)' }}>
          Projects & Research
        </motion.h2>

        <div>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
