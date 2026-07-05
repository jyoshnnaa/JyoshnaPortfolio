'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, FileText, Send, Loader2, CheckCircle } from 'lucide-react';
import { AvatarIntro } from './AvatarIntro';
import { CONTACT_SCRIPT } from '@/lib/portfolio-data';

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

const LINKS = [
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/jyoshnnaa',
    href: 'https://github.com/jyoshnnaa',
    color: '#f0f4f8',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/jyoshna-maraboyina',
    href: 'https://linkedin.com/in/jyoshna-maraboyina',
    color: '#0077b5',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'jyoshna.maraboyina24@gmail.com',
    href: 'mailto:jyoshna.maraboyina24@gmail.com',
    color: '#c9a84c',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 6302038236',
    href: 'tel:+916302038236',
    color: '#00d4aa',
  },
  {
    icon: FileText,
    label: 'Resume',
    value: 'Download PDF',
    href: '/projects/JyoshnaMaraboyina-Resume.pdf',
    color: '#ff6b8a',
  },
];

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(201,168,76,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Avatar closing */}
        <FadeIn>
          <div className="flex flex-col items-center mb-20">
            <div ref={ref} className="relative flex flex-col items-center">
              <div className="relative w-32 h-32 rounded-full overflow-hidden mb-6">
                <Image
                  src="/images/jyoshna.png"
                  alt="Jyoshna"
                  fill
                  className="object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(circle at 60% 30%, rgba(201,168,76,0.2) 0%, transparent 70%)',
                  }}
                />
                {/* Rings */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ border: '1px solid rgba(201,168,76,0.25)', transform: 'scale(1.12)' }}
                />
                <div
                  className="absolute inset-0 rounded-full animate-pulse-ring"
                  style={{ border: '1px solid rgba(201,168,76,0.1)', transform: 'scale(1.25)' }}
                />
              </div>

              {inView && (
                <AvatarIntro
                  lines={CONTACT_SCRIPT}
                  autoPlay
                />
              )}
            </div>

            <div className="mt-10 text-center max-w-2xl">
              <div className="flex items-center gap-4 justify-center mb-6">
                <div className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-[var(--gold-dim)]" />
                <span className="text-xs tracking-widest uppercase text-[var(--gold)]">Contact</span>
                <div className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent to-[var(--gold-dim)]" />
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold mb-4">
                <span className="text-[var(--text-primary)]">Let&apos;s build</span>
                <br />
                <span className="gradient-text-gold">together.</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg">
                Whether you&apos;re looking for a collaborator, an intern, or someone to build your
                next product — I&apos;d love to hear from you.
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Links */}
          <FadeIn delay={0.1}>
            <div className="space-y-3">
              <p className="text-xs tracking-widest uppercase text-[var(--text-muted)] mb-6">
                Find me here
              </p>
              {LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 glass rounded-xl px-5 py-4 hover:-translate-y-0.5 transition-all duration-300"
                    style={{ borderColor: 'rgba(255,255,255,0.04)' }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${link.color}12`, border: `1px solid ${link.color}20` }}
                    >
                      <Icon size={16} style={{ color: link.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-[var(--text-muted)] mb-0.5">{link.label}</p>
                      <p className="text-sm text-[var(--text-primary)] group-hover:text-[var(--gold)] transition-colors">
                        {link.value}
                      </p>
                    </div>
                    <div
                      className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      →
                    </div>
                  </a>
                );
              })}
            </div>
          </FadeIn>

          {/* Contact form */}
          <FadeIn delay={0.2}>
            <div className="glass rounded-2xl p-8">
              <p className="text-xs tracking-widest uppercase text-[var(--text-muted)] mb-6">
                Send a message
              </p>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 gap-4"
                  >
                    <CheckCircle size={40} className="text-[var(--teal)]" />
                    <p className="text-[var(--text-primary)] font-medium">Message sent!</p>
                    <p className="text-sm text-[var(--text-secondary)] text-center">
                      I&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label className="text-xs text-[var(--text-muted)] mb-1.5 block">Name</label>
                      <input
                        value={formState.name}
                        onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                        placeholder="Your full name"
                        className="w-full bg-[var(--surface-3)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none focus:ring-1 focus:ring-[var(--gold-dim)] transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[var(--text-muted)] mb-1.5 block">Email</label>
                      <input
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                        placeholder="your@email.com"
                        className="w-full bg-[var(--surface-3)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none focus:ring-1 focus:ring-[var(--gold-dim)] transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[var(--text-muted)] mb-1.5 block">Message</label>
                      <textarea
                        value={formState.message}
                        onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                        placeholder="Tell me about the opportunity..."
                        rows={5}
                        className="w-full bg-[var(--surface-3)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none focus:ring-1 focus:ring-[var(--gold-dim)] transition-all resize-none"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-60 text-[var(--surface-0)]"
                      style={{
                        background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))',
                      }}
                    >
                      {sending ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <>
                          <Send size={14} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>

        {/* Footer */}
        <FadeIn delay={0.3}>
          <div className="mt-24 pt-8 border-t text-center" style={{ borderColor: 'rgba(201,168,76,0.08)' }}>
            <p className="text-xs text-[var(--text-muted)]">
              © 2025 Jyoshna Maraboyina · Crafted with intention
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1 italic">
              &ldquo;A jack of all trades is a master of none, but oftentimes better than a master of one.&rdquo;
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
