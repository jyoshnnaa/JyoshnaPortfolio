'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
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

export function AboutSection() {
  return (
    <section id="journey" className="py-32 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at right, rgba(201,168,76,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--gold-dim)]" />
            <span className="text-xs tracking-widest uppercase text-[var(--gold)]">My Journey</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span className="text-[var(--text-primary)]">Not a straight</span>
            <br />
            <span className="gradient-text-gold">line.</span>
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-16 mt-16">
          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                I&apos;m a Computer Science Engineering student at{' '}
                <span className="text-[var(--text-primary)] font-medium">
                  Chaitanya Deemed to be University, Hyderabad
                </span>
                , graduating in 2027.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-[var(--text-secondary)] leading-loose">
                But my education doesn&apos;t happen only in classrooms. I&apos;ve been building
                things since before I had the vocabulary for it. A Python script to automate a family
                business task. A website for a local shop. A dashboard that helped someone make a
                better decision.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-[var(--text-secondary)] leading-loose">
                At 20, I founded{' '}
                <span className="text-[var(--gold)] font-medium">Akshna Solutions</span> — a software
                company helping small businesses access the kind of technology that was previously
                reserved for enterprises. Running it while studying taught me something no course
                could: real software solves real problems for real people.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="text-[var(--text-secondary)] leading-loose">
                I deliberately chose breadth over depth early on — not because I couldn&apos;t
                specialize, but because I noticed that the most interesting solutions always live at
                the intersection of disciplines. An AI model without great UX is useless. Backend
                architecture without business context creates waste. Automation without understanding
                the human process it replaces fails.
              </p>
            </FadeIn>
          </div>

          <div className="space-y-6">
            <FadeIn delay={0.15}>
              <div className="glass rounded-2xl p-8 relative overflow-hidden">
                <Quote size={40} className="text-[var(--gold-dim)] mb-4" />
                <blockquote className="text-xl font-medium text-[var(--text-primary)] leading-relaxed italic mb-4">
                  <p>&ldquo;A jack of all trades is a master of none, but oftentimes better than a master of one&rdquo;</p>
                </blockquote>
                <p className="text-[var(--text-secondary)] text-sm">
                  &ldquo;Most people stop reading after the first half. I&apos;ve always been drawn to the
                  second half. It changed how I think about learning, building, and creating value.&rdquo;
                </p>
                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, var(--gold-dim), transparent)',
                  }}
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.25}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Projects Shipped', value: '20+' },
                  { label: 'Domains Mastered', value: '7+' },
                  { label: 'Company Founded', value: '1' },
                  { label: 'Hours Automated', value: '160+/mo' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="glass rounded-xl p-5 text-center hover:border-[var(--gold-dim)] transition-colors"
                  >
                    <div className="text-3xl font-bold gradient-text-gold mb-1">{stat.value}</div>
                    <div className="text-xs text-[var(--text-muted)] tracking-wide">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.35}>
              <div className="glass-teal rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-[var(--teal)] tracking-wide mb-3 uppercase">
                  Currently
                </h3>
                <ul className="space-y-2">
                  {[
                    'B.Tech CSE · Year 4 · Graduating 2027',
                    'CEO & Founder · Akshna Solutions',
                    'Building AI-powered business tools',
                    'Open to Internships, Full-Time Roles, Freelance Projects & Collaborations',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                      <span className="w-1 h-1 rounded-full bg-[var(--teal)] mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
