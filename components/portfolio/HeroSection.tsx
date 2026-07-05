'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { AvatarIntro } from './AvatarIntro';
import { INTRO_SCRIPT } from '@/lib/portfolio-data';

export function HeroSection() {
  const [introComplete, setIntroComplete] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (introComplete) {
      const t = setTimeout(() => setShowContent(true), 300);
      return () => clearTimeout(t);
    }
  }, [introComplete]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-orb-drift"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,170,0.05) 0%, transparent 70%)',
            animation: 'orb-drift 16s ease-in-out infinite reverse',
          }}
        />
        <div
          className="absolute top-2/3 left-1/3 w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,107,138,0.04) 0%, transparent 70%)',
            animation: 'orb-drift 20s ease-in-out infinite 4s',
          }}
        />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(var(--text-secondary) 1px, transparent 1px),
              linear-gradient(90deg, var(--text-secondary) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        {/* Avatar column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center"
        >
          {/* Outer glow ring */}
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full animate-pulse-ring"
              style={{
                background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)',
                transform: 'scale(1.3)',
              }}
            />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                border: '1px solid rgba(201,168,76,0.15)',
                transform: 'scale(1.15)',
                borderRadius: '50%',
              }}
            />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                border: '1px solid rgba(201,168,76,0.06)',
                transform: 'scale(1.3)',
                borderRadius: '50%',
              }}
            />

            {/* Rotating orbit ring */}
            <svg
              className="absolute animate-spin-slow"
              style={{ inset: '-20px', width: 'calc(100% + 40px)', height: 'calc(100% + 40px)' }}
              viewBox="0 0 300 300"
            >
              <circle
                cx="150"
                cy="150"
                r="140"
                fill="none"
                stroke="rgba(201,168,76,0.12)"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
              <circle cx="150" cy="10" r="3" fill="rgba(201,168,76,0.6)" />
              <circle cx="150" cy="290" r="2" fill="rgba(0,212,170,0.5)" />
            </svg>

            {/* Image container */}
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden animate-avatar-reveal">
              <div
                className="absolute inset-0 rounded-full z-10"
                style={{
                  background: 'radial-gradient(circle at 70% 30%, rgba(201,168,76,0.15) 0%, transparent 60%)',
                }}
              />
              <Image
                src="/images/jyoshna.png"
                alt="Jyoshna Maraboyina"
                fill
                className="object-cover object-top"
                priority
              />
              {/* AI overlay shimmer */}
              <div
                className="absolute inset-0 z-20 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, transparent 40%, rgba(201,168,76,0.08) 60%, transparent 80%)',
                  animation: 'shimmer 4s linear infinite',
                  backgroundSize: '200% 200%',
                }}
              />
            </div>
          </div>

          {/* Avatar intro controls below image */}
          <div className="mt-6 flex flex-col items-center">
            <AvatarIntro
              lines={INTRO_SCRIPT}
              onComplete={() => setIntroComplete(true)}
              autoPlay
            />
          </div>
        </motion.div>

        {/* Text content */}
        <div className="flex-1 text-center lg:text-left">
          <AnimatePresence>
            {showContent && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs tracking-widest uppercase text-[var(--gold)] mb-4 font-medium">
                  Software Engineer · Founder · Builder
                </p>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                  <span className="text-[var(--text-primary)]">Jyoshna</span>
                  <br />
                  <span className="gradient-text-gold">Maraboyina</span>
                </h1>

                <div className="mb-8 max-w-lg">
                  <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-4">
                    CSE student, Founder of{' '}
                    <span className="text-[var(--gold)]">Akshna Solutions</span>, and a relentless
                    multi-disciplinary builder.
                  </p>
                  <div className="flex items-center gap-3 lg:justify-start justify-center">
                    <div className="h-px flex-1 max-w-12 bg-gradient-to-r from-transparent to-[var(--gold-dim)]" />
                    <p className="text-xs text-[var(--text-muted)] tracking-wide italic">
                      &ldquo;A jack of all trades is a master of none,
                      <br />
                      but oftentimes better than a master of one.&rdquo;
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
                  {['AI', 'Full Stack', 'Data Analytics', 'Automation', 'Entrepreneurship'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="text-xs tracking-wide px-3 py-1 rounded-full"
                        style={{
                          border: '1px solid rgba(201,168,76,0.2)',
                          color: 'var(--text-secondary)',
                          background: 'rgba(201,168,76,0.04)',
                        }}
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                <div className="flex gap-4 justify-center lg:justify-start">
                  <a
                    href="#projects"
                    className="px-8 py-3 rounded-full text-sm tracking-wide font-medium text-[var(--surface-0)] transition-all duration-300 hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, var(--gold-dim), var(--gold), var(--gold-light))',
                    }}
                  >
                    View My Work
                  </a>
                  <a
                    href="#contact"
                    className="px-8 py-3 rounded-full text-sm tracking-wide font-medium text-[var(--gold)] border border-[var(--gold-dim)] hover:border-[var(--gold)] transition-all duration-300 hover:scale-105"
                  >
                    Get In Touch
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!showContent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center lg:items-start gap-4"
            >
              <div className="h-8 w-48 rounded bg-[var(--surface-3)] animate-pulse" />
              <div className="h-16 w-72 rounded bg-[var(--surface-3)] animate-pulse" />
              <div className="h-4 w-64 rounded bg-[var(--surface-3)] animate-pulse" />
            </motion.div>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase text-[var(--text-muted)]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ChevronDown size={16} className="text-[var(--gold-dim)]" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
