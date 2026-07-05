'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { SKILLS } from '@/lib/portfolio-data';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SkillWeb() {
  const [active, setActive] = useState<string | null>(null);
  const { nodes, edges } = SKILLS;

  const getConnected = (id: string) =>
    edges
      .filter((e) => e[0] === id || e[1] === id)
      .map((e) => (e[0] === id ? e[1] : e[0]));

  const isHighlighted = (id: string) =>
    active === null || active === id || getConnected(active).includes(id);

  return (
    <div className="relative w-full" style={{ paddingBottom: '70%' }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 95" preserveAspectRatio="xMidYMid meet">
        {/* Draw edges */}
        {edges.map(([a, b]) => {
          const nodeA = nodes.find((n) => n.id === a);
          const nodeB = nodes.find((n) => n.id === b);
          if (!nodeA || !nodeB) return null;
          const highlight = active === null || (isHighlighted(a) && isHighlighted(b));
          return (
            <line
              key={`${a}-${b}`}
              x1={nodeA.x}
              y1={nodeA.y}
              x2={nodeB.x}
              y2={nodeB.y}
              stroke={highlight ? 'rgba(201,168,76,0.25)' : 'rgba(255,255,255,0.04)'}
              strokeWidth={highlight ? '0.4' : '0.2'}
              style={{ transition: 'all 0.4s' }}
            />
          );
        })}

        {/* Draw nodes */}
        {nodes.map((node) => {
          const highlighted = isHighlighted(node.id);
          const isActive = active === node.id;
          return (
            <g
              key={node.id}
              className="cursor-pointer"
              onClick={() => setActive(active === node.id ? null : node.id)}
            >
              {/* Outer glow */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 5 : 3.5}
                fill={node.color}
                opacity={highlighted ? (isActive ? 0.25 : 0.1) : 0.04}
                style={{ transition: 'all 0.4s' }}
              />
              {/* Main circle */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 2.8 : 2}
                fill={highlighted ? node.color : 'rgba(255,255,255,0.1)'}
                opacity={highlighted ? 0.9 : 0.3}
                style={{ transition: 'all 0.4s' }}
              />
              {/* Level indicator dots */}
              {Array.from({ length: node.level }).map((_, i) => (
                <circle
                  key={i}
                  cx={node.x - (node.level - 1) * 0.5 + i}
                  cy={node.y + 3.5}
                  r={0.3}
                  fill={highlighted ? node.color : 'rgba(255,255,255,0.2)'}
                  opacity={highlighted ? 0.8 : 0.3}
                  style={{ transition: 'all 0.4s' }}
                />
              ))}
              {/* Label */}
              <text
                x={node.x}
                y={node.y - 3}
                textAnchor="middle"
                fontSize={isActive ? '2' : '1.8'}
                fill={highlighted ? node.color : 'rgba(255,255,255,0.3)'}
                fontWeight={isActive ? 'bold' : 'normal'}
                style={{ transition: 'all 0.4s', fontFamily: 'Inter, sans-serif' }}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const categories = Object.keys(SKILLS.techStack);

  return (
    <section id="skills" className="py-32 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(255,107,138,0.03) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--rose)]" style={{ background: 'var(--rose)' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--rose)' }}>
              Skills
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-4">
            <span className="text-[var(--text-primary)]">The knowledge</span>
            <br />
            <span style={{ background: 'linear-gradient(135deg, var(--rose), #ff9a9a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              web.
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg mb-16">
            Click any node to see how my skills connect. Every domain feeds every other. That&apos;s
            the point.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-start">
          {/* Skill web visualization */}
          <FadeIn delay={0.1}>
            <div className="glass rounded-3xl p-6 relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)',
                }}
              />
              <SkillWeb />
            </div>
          </FadeIn>

          {/* Tech stack */}
          <div className="space-y-3">
            <FadeIn delay={0.15}>
              <p className="text-xs text-[var(--text-muted)] tracking-widest uppercase mb-6">
                Tech Stack
              </p>
            </FadeIn>

            {categories.map((category, i) => {
              const isActive = activeCategory === category;
              const techs = SKILLS.techStack[category as keyof typeof SKILLS.techStack];
              return (
                <FadeIn key={category} delay={0.15 + i * 0.06}>
                  <div
                    className={`glass rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${
                      isActive ? 'glow-gold' : ''
                    }`}
                    onClick={() => setActiveCategory(isActive ? null : category)}
                    style={{
                      borderColor: isActive ? 'rgba(201,168,76,0.3)' : undefined,
                    }}
                  >
                    <div className="px-4 py-3 flex items-center justify-between">
                      <span className="text-sm font-medium text-[var(--text-primary)]">{category}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[var(--text-muted)]">{techs.length} tools</span>
                        <motion.span
                          animate={{ rotate: isActive ? 90 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-[var(--text-muted)] text-xs"
                        >
                          ›
                        </motion.span>
                      </div>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{ height: isActive ? 'auto' : 0 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="px-4 pb-4 flex flex-wrap gap-2">
                        {techs.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-1 rounded-lg"
                            style={{
                              background: 'rgba(201,168,76,0.08)',
                              color: 'var(--gold)',
                              border: '1px solid rgba(201,168,76,0.15)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
