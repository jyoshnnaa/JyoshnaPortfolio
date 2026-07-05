'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, ChevronRight, MessageSquare } from 'lucide-react';
import { PROJECTS, type Project } from '@/lib/portfolio-data';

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

function ProjectStoryModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [chapter, setChapter] = useState(0);

  const chapters = [
    { title: 'The Problem', icon: '01', content: project.problem },
    { title: 'Why I Built It', icon: '02', content: project.why },
    { title: 'My Approach', icon: '03', content: project.approach },
    { title: 'The Challenges', icon: '04', content: project.challenges },
    { title: 'What I Learned', icon: '05', content: project.learned },
    { title: 'The Solution', icon: '06', content: project.solution },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(7,10,14,0.95)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl glass"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image */}
        <div className="relative h-56 overflow-hidden">
          <Image src={project.image} alt={project.title} fill className="object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, transparent 30%, var(--surface-1) 100%)`,
            }}
          />
          <div className="absolute bottom-0 left-0 p-8">
            <div className="flex gap-2 mb-3 flex-wrap">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-white">{project.title}</h2>
            <p className="text-sm text-white/60 mt-1">{project.tagline}</p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full glass text-white/60 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Avatar intro quote */}
        <div className="px-8 pt-6 pb-0">
          <div
            className="rounded-xl p-4 flex gap-3 items-start"
            style={{ background: `${project.color}10`, border: `1px solid ${project.color}20` }}
          >
            <MessageSquare size={16} style={{ color: project.color, marginTop: 2, flexShrink: 0 }} />
            <p className="text-sm italic" style={{ color: project.color }}>
              {project.avatarIntro}
            </p>
          </div>
        </div>

        {/* Chapters */}
        <div className="flex overflow-hidden" style={{ height: '300px' }}>
          {/* Chapter nav */}
          <div
            className="w-48 flex-shrink-0 border-r overflow-y-auto"
            style={{ borderColor: 'rgba(201,168,76,0.1)' }}
          >
            {chapters.map((ch, i) => (
              <button
                key={i}
                onClick={() => setChapter(i)}
                className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-all ${
                  chapter === i
                    ? 'text-[var(--gold)] bg-[rgba(201,168,76,0.06)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                <span
                  className="text-xs font-mono"
                  style={{ color: chapter === i ? project.color : undefined }}
                >
                  {ch.icon}
                </span>
                <span className="text-xs">{ch.title}</span>
                {chapter === i && <ChevronRight size={12} className="ml-auto" />}
              </button>
            ))}
          </div>

          {/* Chapter content */}
          <div className="flex-1 overflow-y-auto p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={chapter}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                  {chapters[chapter].title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-loose text-sm">
                  {chapters[chapter].content}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer links */}
        <div
          className="px-8 py-5 flex items-center gap-4 border-t"
          style={{ borderColor: 'rgba(201,168,76,0.1)' }}
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
            >
              <Github size={14} />
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--teal)] transition-colors"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          <button
            onClick={() => setChapter((c) => Math.min(c + 1, chapters.length - 1))}
            className="ml-auto text-xs px-4 py-2 rounded-full"
            style={{
              background: `${project.color}15`,
              color: project.color,
              border: `1px solid ${project.color}30`,
            }}
          >
            {chapter < chapters.length - 1 ? 'Next Chapter →' : 'Read from start ↺'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="group cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <div className="relative overflow-hidden rounded-2xl glass hover:border-[var(--gold-dim)] transition-all duration-500 hover:-translate-y-1">
          <div className="relative h-52 overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to bottom, transparent 40%, ${project.color}20 70%, var(--surface-2) 100%)`,
              }}
            />
            {/* Color accent top line */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
            />
          </div>

          <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-3">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: `${project.color}10`,
                    color: project.color,
                    border: `1px solid ${project.color}20`,
                  }}
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 3 && (
                <span className="text-xs px-2 py-0.5 rounded-full text-[var(--text-muted)]">
                  +{project.tags.length - 3}
                </span>
              )}
            </div>

            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 group-hover:text-[var(--gold)] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.tagline}</p>

            <div className="mt-4 flex items-center gap-2 text-xs" style={{ color: project.color }}>
              <span>Read the story</span>
              <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && <ProjectStoryModal project={project} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-32 px-6 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(0,212,170,0.03) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--teal-dim)]" />
            <span className="text-xs tracking-widest uppercase text-[var(--teal)]">Projects</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-4">
            <span className="text-[var(--text-primary)]">Things I&apos;ve</span>
            <br />
            <span className="gradient-text-teal">built.</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-xl text-lg mb-16">
            Each project is a story — a problem I noticed, a decision I made, and a lesson I
            carried forward.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <FadeIn delay={0.4}>
          <div
            className="mt-8 rounded-2xl p-8 text-center"
            style={{ border: '1px dashed rgba(201,168,76,0.15)' }}
          >
            <p className="text-[var(--text-muted)] text-sm mb-2">More projects coming soon</p>
            <p className="text-xs text-[var(--text-muted)]">
              Each one a new chapter in the same story.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
