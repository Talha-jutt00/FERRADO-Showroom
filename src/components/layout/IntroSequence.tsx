import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FerradoLogo } from '../brand/FerradoLogo';

interface IntroSequenceProps {
  onComplete: () => void;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<'emblem' | 'wordmark' | 'tagline' | 'exit'>('emblem');

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 350);
      return () => window.clearTimeout(quickTimer);
    }

    const t1 = window.setTimeout(() => setStage('wordmark'), 450);
    const t2 = window.setTimeout(() => setStage('tagline'), 950);
    const t3 = window.setTimeout(() => setStage('exit'), 2150);
    const t4 = window.setTimeout(onComplete, 2750);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete, prefersReducedMotion]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        role="region"
        aria-label="FERRADO Brand Introduction"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'exit' ? 0 : 1 }}
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] bg-[#101010] text-[#F5F3EE] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
      >
        {/* Subtle studio radial luminescence */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(216,200,170,0.09),transparent_58%)]"
        />
        {/* Architectural hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 sm:inset-10 border border-[#D8C8AA]/12"
        />

        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
          {/* Step 2: Reveal FERRADO metallic silver emblem */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <FerradoLogo variant="dark" layout="monogram" size="xl" decorative />
          </motion.div>

          {/* Step 3: Display FERRADO typography */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{
              opacity: stage === 'emblem' ? 0 : 1,
              y: stage === 'emblem' ? 14 : 0,
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7"
          >
            <p className="font-serif text-3xl sm:text-5xl font-semibold tracking-[0.44em] uppercase text-[#F5F3EE] pl-[0.44em]">
              FERRADO
            </p>
          </motion.div>

          {/* Precision accent line + Step 4: Tagline */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{
              opacity: stage === 'tagline' || stage === 'exit' ? 1 : 0,
              y: stage === 'tagline' || stage === 'exit' ? 0 : 8,
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-col items-center gap-3.5"
          >
            <span className="block h-[1px] w-16 bg-gradient-to-r from-transparent via-[#A51F25] to-transparent" />
            <p className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.34em] uppercase text-[#D8C8AA]">
              THE ART OF AUTOMOTIVE EXCELLENCE.
            </p>
          </motion.div>
        </div>

        {/* Always-accessible skip control */}
        <button
          type="button"
          onClick={onComplete}
          className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8C8AA] hover:text-[#F5F3EE] border border-[#D8C8AA]/30 hover:border-[#D8C8AA] px-4 py-2.5 transition-colors cursor-pointer bg-[#101010]/70"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
