'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Star, Award, Zap } from 'lucide-react';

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

const ACHIEVEMENTS = [
  {
    icon: Trophy,
    color: '#c9a84c',
    title: 'Founder',
    org: 'Akshna Solutions',
    year: '2025 – Present',
    description:
      'Started Akshna Solutions to build AI-powered applications, websites, and automation solutions for businesses.',
  },
  {
    icon: Zap,
    color: '#00d4aa',
    title: 'AI Projects',
    org: 'Personal & Client Work',
    year: '2025 – Present',
    description:
      'Developing AI chatbots, workflow automations, and intelligent web applications using modern AI technologies.',
  },
  {
    icon: Award,
    color: '#fbbf24',
    title: 'Full Stack Development',
    org: 'React • Next.js • TypeScript',
    year: '2024 – Present',
    description:
      'Building responsive web applications with modern frontend frameworks and scalable backend solutions.',
  },
  {
    icon: Star,
    color: '#ff6b8a',
    title: 'Portfolio Projects',
    org: 'Personal Projects',
    year: '2024 – Present',
    description:
      'Created multiple real-world applications showcasing UI/UX design, APIs, authentication, and database integration.',
  },
  {
    icon: Trophy,
    color: '#a78bfa',
    title: 'Product Management Experience',
    org: 'Case Studies',
    year: '2026',
    description:
      'Designed user-focused product concepts, interactive prototypes, and end-to-end solutions for internship assignments.',
  },
  {
    icon: Award,
    color: '#7c94b6',
    title: 'Continuous Learning',
    org: 'AI • Full Stack • Cloud',
    year: 'Ongoing',
    description:
      'Actively expanding skills through hands-on projects, technical research, and building production-ready applications.',
  },
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-32 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(251,191,36,0.03) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--gold-dim)]" />
            <span className="text-xs tracking-widest uppercase text-[var(--gold)]">Achievements</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-4">
            <span className="text-[var(--text-primary)]">Proof of</span>
            <br />
            <span className="gradient-text-gold">work.</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg mb-16">
            Not just certificates. Milestones that represent real learning, real effort, and real
            impact.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((achievement, i) => {
            const Icon = achievement.icon;
            return (
              <FadeIn key={achievement.title} delay={i * 0.08}>
                <div
                  className="glass rounded-2xl p-6 h-full hover:-translate-y-1 transition-transform duration-500 cursor-default group"
                  style={{ borderColor: 'rgba(255,255,255,0.04)' }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${achievement.color}15`, border: `1px solid ${achievement.color}20` }}
                  >
                    <Icon size={18} style={{ color: achievement.color }} />
                  </div>

                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono" style={{ color: achievement.color }}>
                      {achievement.year}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1 group-hover:text-[var(--gold)] transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mb-3">{achievement.org}</p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {achievement.description}
                  </p>

                  <div
                    className="mt-4 h-px w-0 group-hover:w-full transition-all duration-700"
                    style={{ background: `linear-gradient(90deg, ${achievement.color}, transparent)` }}
                  />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
