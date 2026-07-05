'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TIMELINE, type TimelineItem } from '@/lib/portfolio-data';
import { Briefcase, GraduationCap, Rocket, Award, type LucideProps } from 'lucide-react';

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

type LucideIcon = React.ForwardRefExoticComponent<Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>>;

const TYPE_CONFIG: Record<TimelineItem['type'], { color: string; Icon: LucideIcon }> = {
  work: { color: '#00d4aa', Icon: Briefcase },
  education: { color: '#7c94b6', Icon: GraduationCap },
  achievement: { color: '#fbbf24', Icon: Award },
  founding: { color: '#c9a84c', Icon: Rocket },
};

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [hovered, setHovered] = useState(false);
  const { color, Icon } = TYPE_CONFIG[item.type];
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`relative grid grid-cols-[1fr_auto_1fr] gap-4 items-start`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Left content */}
      <div className={`${isLeft ? 'col-start-1' : 'col-start-3'} ${isLeft ? 'text-right' : 'text-left'}`}>
        <div
          className={`inline-block glass rounded-2xl p-5 transition-all duration-500 ${
            hovered ? 'glow-gold' : ''
          }`}
          style={{
            borderColor: hovered ? `${color}30` : 'rgba(255,255,255,0.04)',
          }}
        >
          <div className={`flex items-center gap-2 mb-1 ${isLeft ? 'justify-end' : 'justify-start'}`}>
            <span className="text-xs font-mono" style={{ color }}>{item.year}</span>
          </div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">{item.title}</h3>
          <p className="text-xs text-[var(--text-muted)] mb-2">{item.org}</p>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
          {item.tags && (
            <div className={`flex flex-wrap gap-1 mt-3 ${isLeft ? 'justify-end' : 'justify-start'}`}>
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: `${color}10`, color, border: `1px solid ${color}20` }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center connector */}
      <div className="col-start-2 flex flex-col items-center">
        <motion.div
          animate={hovered ? { scale: 1.3 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-10 h-10 rounded-full glass flex items-center justify-center z-10"
          style={{ border: `2px solid ${color}40` }}
        >
          <Icon size={16} style={{ color }} />
        </motion.div>
      </div>

      {/* Right empty space */}
      <div className={`${isLeft ? 'col-start-3' : 'col-start-1'}`} />
    </motion.div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-32 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 30%, rgba(201,168,76,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--gold-dim)]" />
            <span className="text-xs tracking-widest uppercase text-[var(--gold)]">Experience</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-4">
            <span className="text-[var(--text-primary)]">Chapters of</span>
            <br />
            <span className="gradient-text-gold">my story.</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg mb-16">
            Every milestone shaped how I think, build, and lead.
          </p>
        </FadeIn>

        {/* Legend */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-4 mb-12">
            {Object.entries(TYPE_CONFIG).map(([type, { color, Icon }]) => (
              <div key={type} className="flex items-center gap-2">
                <Icon size={12} style={{ color }} />
                <span className="text-xs text-[var(--text-muted)] capitalize">{type}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Timeline — vertical line */}
        <div className="relative">
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, transparent, var(--gold-dim), transparent)' }}
          />

          <div className="space-y-8">
            {TIMELINE.map((item, i) => (
              <TimelineCard key={`${item.year}-${item.title}`} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
