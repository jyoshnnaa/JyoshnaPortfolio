'use client';

import { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Loader2, X, ChevronDown } from 'lucide-react';
import { AI_RESPONSES } from '@/lib/portfolio-data';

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

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const QUICK_QUESTIONS = [
  'Tell me about your best project.',
  "Why should we hire you?",
  'Tell me about Akshna Solutions.',
  'What technologies do you work with?',
  'Tell me about your education.',
  "How do I contact you?",
];

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('project') || lower.includes('build') || lower.includes('portfolio')) return AI_RESPONSES.project;
  if (lower.includes('hire') || lower.includes('why you') || lower.includes('choose')) return AI_RESPONSES.hire;
  if (lower.includes('akshna') || lower.includes('company') || lower.includes('founder') || lower.includes('startup')) return AI_RESPONSES.akshna;
  if (lower.includes('tech') || lower.includes('stack') || lower.includes('language') || lower.includes('framework') || lower.includes('skill')) return AI_RESPONSES.tech;
  if (lower.includes('education') || lower.includes('university') || lower.includes('degree') || lower.includes('study')) return AI_RESPONSES.education;
  if (lower.includes('contact') || lower.includes('email') || lower.includes('reach') || lower.includes('connect')) return AI_RESPONSES.contact;
  return AI_RESPONSES.default;
}

function ChatInterface({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hi! I'm Jyoshna's AI assistant. Ask me anything — about her projects, experience, skills, or why you should work together.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const send = useCallback(
    async (text: string) => {
      if (!text.trim() || loading) return;
      const userMsg: Message = { role: 'user', content: text };
      setMessages((m) => [...m, userMsg]);
      setInput('');
      setLoading(true);

      await new Promise((r) => setTimeout(r, 700 + Math.random() * 500));
      const response = getResponse(text);
      setMessages((m) => [...m, { role: 'assistant', content: response }]);
      setLoading(false);

      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    },
    [loading]
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] rounded-3xl glass overflow-hidden shadow-2xl"
      style={{ boxShadow: '0 0 60px rgba(201,168,76,0.15), 0 20px 60px rgba(0,0,0,0.5)' }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center gap-3 border-b"
        style={{ borderColor: 'rgba(201,168,76,0.1)' }}
      >
        <div className="relative w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
          <Image src="/images/jyoshna.png" alt="Jyoshna" fill className="object-cover object-top" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-[var(--text-primary)]">Talk with Jyoshna</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--teal)]" />
            <p className="text-xs text-[var(--text-muted)]">AI Assistant · Online</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Messages */}
      <div className="h-72 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'text-[var(--surface-0)]'
                  : 'text-[var(--text-secondary)] glass'
              }`}
              style={
                msg.role === 'user'
                  ? { background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))' }
                  : {}
              }
            >
              {msg.content}
            </div>
          </motion.div>
        ))}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="glass rounded-2xl px-4 py-2.5">
              <Loader2 size={14} className="animate-spin text-[var(--gold)]" />
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick questions */}
      <div
        className="px-4 py-2 border-t flex gap-2 overflow-x-auto"
        style={{ borderColor: 'rgba(201,168,76,0.06)' }}
      >
        {QUICK_QUESTIONS.slice(0, 3).map((q) => (
          <button
            key={q}
            onClick={() => send(q)}
            className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors"
            style={{ border: '1px solid rgba(201,168,76,0.12)', background: 'rgba(201,168,76,0.04)' }}
          >
            {q.length > 22 ? q.slice(0, 22) + '…' : q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div
        className="p-3 border-t"
        style={{ borderColor: 'rgba(201,168,76,0.1)' }}
      >
        <form
          onSubmit={(e) => { e.preventDefault(); send(input); }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1 bg-[var(--surface-3)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none focus:ring-1 focus:ring-[var(--gold-dim)] transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))' }}
          >
            <Send size={13} className="text-[var(--surface-0)]" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}

export function AIChatButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-3 px-5 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
        style={{
          background: 'linear-gradient(135deg, var(--gold-dim), var(--gold))',
          boxShadow: '0 0 30px rgba(201,168,76,0.3), 0 8px 30px rgba(0,0,0,0.4)',
          display: open ? 'none' : 'flex',
        }}
      >
        <MessageSquare size={16} className="text-[var(--surface-0)]" />
        <span className="text-xs font-semibold text-[var(--surface-0)] tracking-wide">
          Talk with Jyoshna
        </span>
      </motion.button>

      <AnimatePresence>{open && <ChatInterface onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

export function AIChatSection() {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)' }}
          >
            <MessageSquare size={14} className="text-[var(--gold)]" />
            <span className="text-xs text-[var(--gold)] tracking-wide">AI Recruiter Assistant</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mb-4">
            Have questions? Just ask.
          </h2>
          <p className="text-[var(--text-secondary)] mb-8">
            Click the button in the bottom-right corner to chat with my AI assistant. Ask anything
            about my projects, skills, or experience.
          </p>
          <div className="flex items-center justify-center gap-2 text-[var(--text-muted)] text-sm">
            <span>Look for the</span>
            <span className="text-[var(--gold)] font-medium">&ldquo;Talk with Jyoshna&rdquo;</span>
            <span>button</span>
            <ChevronDown size={14} className="rotate-[270deg]" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
