'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const DOMAINS = [
  { label: 'Software Engineering', desc: 'Systems thinking at scale', color: '#c9a84c', x: 50, y: 15 },
  { label: 'Frontend', desc: 'Experiences users love', color: '#00d4aa', x: 85, y: 35 },
  { label: 'Backend', desc: 'Systems that never sleep', color: '#00d4aa', x: 85, y: 65 },
  { label: 'AI & ML', desc: 'Intelligence amplified', color: '#ff6b8a', x: 50, y: 85 },
  { label: 'Data Analytics', desc: 'Truth in numbers', color: '#fbbf24', x: 15, y: 65 },
  { label: 'Automation', desc: 'Time given back', color: '#a78bfa', x: 15, y: 35 },
];

export function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section className="py-32 px-6 relative overflow-hidden bg-[var(--surface-1)]">
      {/* Parallax orb */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-[var(--gold-dim)]" />
                <span className="text-xs tracking-widest uppercase text-[var(--gold)]">Philosophy</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                <span className="text-[var(--text-primary)]">Why I learn</span>
                <br />
                <span className="gradient-text-gold">everything.</span>
              </h2>

              <div className="space-y-6">
                <p className="text-[var(--text-secondary)] leading-loose">
                  The full quote is{' '}
                  <span className="text-[var(--text-primary)] italic">
                    &ldquo;A jack of all trades is a master of none, but oftentimes better than a master
                    of one.&rdquo;
                  </span>
                </p>
                <p className="text-[var(--text-secondary)] leading-loose">
                  Most people only say the first half. I live by the second. Not because
                  specialization is wrong — but because the most valuable problems sit at the
                  intersection of multiple fields.
                </p>
                <p className="text-[var(--text-secondary)] leading-loose">
                  An AI engineer who can&apos;t talk to business stakeholders. A designer who
                  can&apos;t think about scale. A data scientist who can&apos;t ship a product.
                  These are the gaps I was born to fill.
                </p>
                <p className="text-[var(--text-secondary)] leading-loose">
                  Every domain I learn makes every other domain stronger. That&apos;s not
                  distraction. That&apos;s compound interest on curiosity.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Radial domain viz */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Connection lines from center to each domain */}
                {DOMAINS.map((d) => (
                  <line
                    key={d.label}
                    x1={50}
                    y1={50}
                    x2={d.x}
                    y2={d.y}
                    stroke={d.color}
                    strokeWidth="0.3"
                    strokeOpacity="0.3"
                    strokeDasharray="2 2"
                  />
                ))}
                {/* Cross-connections */}
                {DOMAINS.map((d, i) => {
                  const next = DOMAINS[(i + 1) % DOMAINS.length];
                  return (
                    <line
                      key={`cross-${i}`}
                      x1={d.x}
                      y1={d.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="rgba(201,168,76,0.08)"
                      strokeWidth="0.2"
                    />
                  );
                })}
                {/* Center node */}
                <circle cx={50} cy={50} r={6} fill="rgba(201,168,76,0.1)" />
                <circle cx={50} cy={50} r={3.5} fill="var(--gold)" opacity="0.8" />
                <text x={50} y={53.5} textAnchor="middle" fontSize="1.8" fill="var(--surface-0)" fontWeight="bold">
                  JM
                </text>
                {/* Domain nodes */}
                {DOMAINS.map((d) => (
                  <g key={d.label}>
                    <circle cx={d.x} cy={d.y} r={4} fill={d.color} opacity="0.08" />
                    <circle cx={d.x} cy={d.y} r={2} fill={d.color} opacity="0.9" />
                    <text
                      x={d.x}
                      y={d.y <= 50 ? d.y - 4 : d.y + 5.5}
                      textAnchor="middle"
                      fontSize="2"
                      fill={d.color}
                      opacity="0.9"
                      fontFamily="Inter, sans-serif"
                    >
                      {d.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
