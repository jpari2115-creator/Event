import React, { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PartyPopper } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EVENTS } from '../data/festivalData';
import { FabricWave } from '../components/FabricWave';

const PARTY_COLORS = ['#CB2124', '#09386C', '#FFFFFF', '#F5B700', '#1B8A5A', '#FF5A5F'];

export const RegistrationSuccessScreen: React.FC = () => {
  const { route, navigate, profile } = useApp();
  const eventKey = route.eventId && EVENTS[route.eventId] ? route.eventId : 'dance';
  const event = EVENTS[eventKey];
  const participationId = route.lastParticipationId ?? profile.passId;
  const timersRef = useRef<number[]>([]);

  const firePartyPoppers = useCallback(() => {
    // Respect prefers-reduced-motion
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    // Clear any queued bursts
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    // Left party popper cannon
    confetti({
      particleCount: 65,
      angle: 60,
      spread: 62,
      startVelocity: 58,
      origin: { x: 0.04, y: 0.88 },
      colors: PARTY_COLORS,
      ticks: 240,
      gravity: 0.95,
      scalar: 1.05,
    });

    // Right party popper cannon
    confetti({
      particleCount: 65,
      angle: 120,
      spread: 62,
      startVelocity: 58,
      origin: { x: 0.96, y: 0.88 },
      colors: PARTY_COLORS,
      ticks: 240,
      gravity: 0.95,
      scalar: 1.05,
    });

    // Center celebratory burst slightly after the check circle pops in
    timersRef.current.push(
      window.setTimeout(() => {
        confetti({
          particleCount: 90,
          spread: 95,
          startVelocity: 42,
          origin: { x: 0.5, y: 0.42 },
          colors: PARTY_COLORS,
          ticks: 260,
          gravity: 0.85,
          shapes: ['circle', 'square'],
        });
      }, 220)
    );

    // Second wave twin poppers for extra richness
    timersRef.current.push(
      window.setTimeout(() => {
        confetti({
          particleCount: 38,
          angle: 68,
          spread: 50,
          startVelocity: 50,
          origin: { x: 0.12, y: 0.92 },
          colors: PARTY_COLORS,
          ticks: 200,
        });
        confetti({
          particleCount: 38,
          angle: 112,
          spread: 50,
          startVelocity: 50,
          origin: { x: 0.88, y: 0.92 },
          colors: PARTY_COLORS,
          ticks: 200,
        });
      }, 520)
    );
  }, []);

  useEffect(() => {
    firePartyPoppers();
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [firePartyPoppers]);

  return (
    <div className="min-h-screen w-full bg-dark-background text-white flex flex-col justify-between px-5 py-12 relative overflow-hidden">
      <FabricWave position="bottom" className="h-44 lg:h-56" />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex justify-center pt-4"
      >
        <span className="font-headline text-2xl font-bold text-white tracking-wider">
          PRAWAAH
        </span>
      </motion.div>

      {/* Confirmation Centerpiece */}
      <main className="relative z-10 my-auto w-full max-w-md mx-auto flex flex-col items-center text-center gap-6 py-8">
        <div className="relative flex items-center justify-center">
          {/* Expanding Celebration Ripple Rings */}
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.6, opacity: 0.65 }}
            animate={{ scale: 2.25, opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
            className="absolute w-24 h-24 rounded-full border-2 border-success/60 pointer-events-none"
          />
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0.55 }}
            animate={{ scale: 1.85, opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="absolute w-24 h-24 rounded-full border-2 border-accent-red/60 pointer-events-none"
          />

          {/* Animated Check Circle */}
          <motion.div
            initial={{ scale: 0, rotate: -25 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.05 }}
            className="relative w-24 h-24 rounded-full bg-surface-white flex items-center justify-center border-4 border-primary-navy shadow-2xl"
          >
            <svg
              viewBox="0 0 52 52"
              className="w-14 h-14"
              aria-hidden="true"
            >
              <motion.circle
                cx="26"
                cy="26"
                r="22"
                fill="#DCFCE7"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 340, damping: 20, delay: 0.15 }}
              />
              <motion.path
                d="M15 27L22.5 34.5L37.5 18.5"
                fill="none"
                stroke="#1B8A5A"
                strokeWidth="4.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
              />
            </svg>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-2"
        >
          <h1 className="font-headline text-3xl font-bold text-white">
            Registration Successful!
          </h1>
          <p className="text-sm lg:text-base text-secondary-text">
            You&apos;re confirmed for{' '}
            <span className="text-white font-semibold">{event.title}</span>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22, delay: 0.4 }}
          className="w-full max-w-xs rounded-2xl bg-secondary-navy border border-border-navy px-5 py-4 flex flex-col gap-1 shadow-xl"
        >
          <span className="text-xs text-secondary-text">Your Participation ID is</span>
          <span className="font-title text-xl font-bold text-white tabular-nums tracking-wider">
            {participationId}
          </span>
        </motion.div>

        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={firePartyPoppers}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-navy/90 border border-border-navy text-xs font-semibold text-white hover:bg-primary-navy transition-colors cursor-pointer"
        >
          <PartyPopper className="w-4 h-4 text-accent-red" aria-hidden="true" />
          <span>Celebrate Again</span>
        </motion.button>
      </main>

      {/* Actions */}
      <motion.footer
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center gap-3 pb-4"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate({ name: 'home' })}
          className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-accent-red text-white text-[15px] font-semibold shadow-lg shadow-accent-red/25 hover:brightness-105 transition-all cursor-pointer"
        >
          Back to Home
        </motion.button>

        <button
          type="button"
          onClick={() => navigate({ name: 'my-events' })}
          className="text-sm text-secondary-text hover:text-white transition-colors py-2 cursor-pointer"
        >
          View in My Events
        </button>
      </motion.footer>
    </div>
  );
};
