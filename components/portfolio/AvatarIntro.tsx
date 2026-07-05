'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw, Pause, Play, SkipForward } from 'lucide-react';

interface AvatarIntroProps {
  lines: { text: string; delay: number; pause: number }[];
  onComplete?: () => void;
  autoPlay?: boolean;
}

export function AvatarIntro({ lines, onComplete, autoPlay = true }: AvatarIntroProps) {
  const [currentLine, setCurrentLine] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [muted, setMuted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => timerRef.current.forEach(clearTimeout);

  const startIntro = () => {
    clearTimers();
    setCurrentLine(-1);
    setDone(false);
    setSkipped(false);
    setVisible(true);
    setPaused(false);

    let totalDelay = 300;
    lines.forEach((line, i) => {
      const t = setTimeout(() => {
        setCurrentLine(i);
      }, totalDelay + line.delay);
      timerRef.current.push(t);
      totalDelay += line.delay + line.pause;
    });

    const endT = setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, totalDelay + 600);
    timerRef.current.push(endT);
  };

  useEffect(() => {
    if (autoPlay) startIntro();
    return () => clearTimers();
  }, []);

  const handleSkip = () => {
    clearTimers();
    setSkipped(true);
    setDone(true);
    setVisible(false);
    onComplete?.();
  };

  const handleReplay = () => startIntro();
  const handlePause = () => setPaused((p) => !p);

  if (skipped) return null;

  return (
    <div className="pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Speech bubble */}
            <AnimatePresence mode="wait">
              {currentLine >= 0 && !done && (
                <motion.div
                  key={currentLine}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 text-center"
                >
                  <div className="glass rounded-2xl px-4 py-3 text-sm leading-relaxed text-[var(--text-primary)] whitespace-pre-line glow-gold">
                    {lines[currentLine]?.text}
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-3 h-3 glass rotate-45" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls — always pointer-events-auto */}
      <div className="pointer-events-auto flex items-center gap-2 mt-3">
        <button
          onClick={() => setMuted((m) => !m)}
          className="p-1.5 rounded-full glass text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>
        {!done && (
          <button
            onClick={handlePause}
            className="p-1.5 rounded-full glass text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
            title={paused ? 'Play' : 'Pause'}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
        <button
          onClick={handleReplay}
          className="p-1.5 rounded-full glass text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
          title="Replay"
        >
          <RotateCcw size={13} />
        </button>
        {!done && (
          <button
            onClick={handleSkip}
            className="p-1.5 rounded-full glass text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors text-xs"
            title="Skip intro"
          >
            <SkipForward size={13} />
          </button>
        )}
      </div>
    </div>
  );
}
