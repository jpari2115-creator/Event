import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bell, Menu } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FEATURED_EVENTS, IMAGES } from '../data/festivalData';
import { AppShell } from '../components/AppShell';
import { SafeImage } from '../components/SafeImage';

// Starting offset matching the Stitch countdown screenshot (12d 14h 25m 08s)
const INITIAL_SECONDS_REMAINING = 12 * 86400 + 14 * 3600 + 25 * 60 + 8;
const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function formatCountdown(totalSeconds: number) {
  const s = Math.max(0, totalSeconds);
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return [
    { value: String(days).padStart(2, '0'), label: 'Days' },
    { value: String(hours).padStart(2, '0'), label: 'Hrs' },
    { value: String(mins).padStart(2, '0'), label: 'Mins' },
    { value: String(secs).padStart(2, '0'), label: 'Secs' },
  ];
}

export const HomeScreen: React.FC = () => {
  const { navigate, setIsMenuOpen, setIsNotificationsOpen, unreadCount } = useApp();
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS_REMAINING);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdownUnits = formatCountdown(secondsLeft);

  return (
    <AppShell activeTab="home">
      {/* Hero Stage Section */}
      <header className="relative w-full overflow-hidden">
        <motion.div
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="relative h-64 lg:h-[380px] w-full"
        >
          <SafeImage
            src={IMAGES.heroDancer}
            alt="Indian classical and contemporary dancer in flowing crimson attire on stage"
            objectPosition="top"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-dark-background/75 via-dark-background/25 to-dark-background"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-dark-background/85 via-dark-background/35 to-transparent"
          />
        </motion.div>

        {/* Mobile Top App Bar */}
        <div className="lg:hidden absolute top-0 inset-x-0 px-5 pt-4 pb-2 flex items-center justify-between z-10">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary-navy/90 text-white hover:bg-primary-navy transition-colors cursor-pointer backdrop-blur-sm"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </motion.button>

          <span className="font-headline text-2xl font-bold text-white tracking-wider">
            PRAWAAH
          </span>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsNotificationsOpen(true)}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary-navy/90 text-white hover:bg-primary-navy transition-colors cursor-pointer backdrop-blur-sm"
          >
            <Bell className="w-5 h-5" aria-hidden="true" />
            {unreadCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-accent-red"
              />
            )}
          </motion.button>
        </div>

        {/* Festival Countdown Overlay */}
        <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-8 pb-6 lg:pb-10 -mt-12 lg:-mt-40 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08, ease: SMOOTH_EASE }}
            className="hidden lg:flex flex-col gap-2 max-w-xl pb-1"
          >
            <p className="text-sm font-medium text-secondary-text">
              Prawaah · Miranda House × NCWEB
            </p>
            <h1 className="font-headline text-5xl font-bold text-white tracking-tight leading-tight">
              A Celebration of Culture &amp; Expression
            </h1>
            <p className="text-base text-secondary-text pt-1">
              21–23 March 2025 · Main Auditorium, Main Stage &amp; Front Lawns
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: SMOOTH_EASE }}
            className="flex flex-col gap-3 lg:w-full lg:max-w-md"
          >
            <p className="font-headline text-xl font-bold text-white text-center lg:text-left">
              Festival Countdown
            </p>
            <div className="grid grid-cols-4 gap-2 py-3.5 px-4 rounded-2xl bg-secondary-navy/95 border border-border-navy text-center tabular-nums backdrop-blur-sm shadow-lg">
              {countdownUnits.map((unit, idx) => (
                <div
                  key={unit.label}
                  className={`flex flex-col items-center gap-0.5 ${
                    idx < 3 ? 'border-r border-border-navy' : ''
                  }`}
                >
                  <motion.span
                    key={unit.value}
                    initial={{ opacity: 0.55, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                    className="font-title text-2xl font-bold text-white"
                  >
                    {unit.value}
                  </motion.span>
                  <span className="text-[11px] font-medium text-secondary-text">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </header>

      {/* White Content Sheet */}
      <main className="flex-1 w-full bg-surface-white text-on-surface-white rounded-t-3xl lg:rounded-t-none">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 pt-6 lg:pt-10 pb-10 lg:pb-14 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-title text-xl lg:text-2xl font-bold text-on-surface-white">
              Featured Competitions
            </h2>
            <motion.button
              type="button"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate({ name: 'explore' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-navy hover:text-accent-red transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>See all</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>

          {/* Competition Cards Grid with staggered reveal */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 lg:gap-4">
            {FEATURED_EVENTS.map((event, idx) => (
              <motion.button
                key={event.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.36,
                  delay: 0.08 + idx * 0.05,
                  ease: SMOOTH_EASE,
                }}
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate({ name: 'event-detail', eventId: event.id })}
                className="w-full text-left rounded-2xl bg-dark-background text-white p-3.5 border border-border-navy flex items-center gap-3.5 transition-colors duration-150 hover:bg-secondary-navy hover:border-primary-navy cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red shadow-sm hover:shadow-md"
              >
                <SafeImage
                  src={event.image}
                  alt={event.title}
                  objectPosition={event.imagePosition}
                  className="w-20 h-16 lg:w-22 lg:h-18 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <h3 className="font-title text-base font-bold text-white truncate">
                    {event.shortTitle}
                  </h3>
                  <p className="text-xs text-secondary-text truncate">
                    {event.featuredSubtitle ?? event.subtitle}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-surface-white text-on-surface-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </motion.button>
            ))}
          </div>

          {/* Organiser Credit Strip */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.4, ease: SMOOTH_EASE }}
            className="rounded-2xl bg-light-background p-4 lg:p-5 border border-border-light flex items-center justify-between gap-4 mt-1"
          >
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-sm lg:text-base font-bold text-on-light-background">
                Miranda House × NCWEB
              </span>
              <span className="text-xs lg:text-sm text-muted-text-light">
                Organised by Prawaah · 21–23 Mar
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate({ name: 'schedule' })}
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary-navy hover:text-accent-red transition-colors cursor-pointer"
              >
                <span>View Schedule</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-semibold text-primary-navy tabular-nums">
                2025
              </span>
            </div>
          </motion.section>
        </div>
      </main>
    </AppShell>
  );
};
