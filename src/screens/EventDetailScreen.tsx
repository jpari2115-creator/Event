import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Share2,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EVENTS } from '../data/festivalData';
import { AppShell } from '../components/AppShell';
import { SafeImage } from '../components/SafeImage';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const EventDetailScreen: React.FC = () => {
  const { route, navigate, goBack, isRegistered, showToast, setIsPassModalOpen } = useApp();
  const [rulesOpen, setRulesOpen] = useState(false);

  const eventKey = route.eventId && EVENTS[route.eventId] ? route.eventId : 'dance';
  const event = EVENTS[eventKey];
  const alreadyRegistered = isRegistered(event.id);

  const handleShare = async () => {
    const shareText = `${event.title} at Prawaah 2025 — ${event.dateFull} · ${event.venue}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
        showToast('Event details copied to clipboard.');
        return;
      }
    } catch {
      // fall through to toast
    }
    showToast('Ready to share this competition.');
  };

  return (
    <AppShell hideBottomNav>
      <div className="flex-1 w-full max-w-6xl mx-auto lg:px-8 lg:py-10 pb-28 lg:pb-12 flex flex-col">
        {/* Desktop Back Bar */}
        <div className="hidden lg:flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary-text hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-navy border border-border-navy text-sm font-medium text-white hover:bg-primary-navy transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </motion.button>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
          {/* Hero Image */}
          <motion.header
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: SMOOTH_EASE }}
            className="relative w-full lg:col-span-6 lg:rounded-3xl lg:overflow-hidden lg:border lg:border-border-navy"
          >
            <SafeImage
              src={event.heroImage ?? event.image}
              alt={event.title}
              objectPosition={event.imagePosition}
              className="w-full h-72 sm:h-80 lg:h-[480px] object-cover"
            />
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-0 bg-gradient-to-b from-dark-background/55 via-transparent to-dark-background"
            />

            {/* Mobile Contextual Top Bar */}
            <div className="lg:hidden absolute top-0 inset-x-0 px-5 pt-4 flex items-center justify-between">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={goBack}
                aria-label="Back to Explore"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary-navy/90 text-white hover:bg-primary-navy transition-colors cursor-pointer backdrop-blur-sm"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={handleShare}
                aria-label="Share competition"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary-navy/90 text-white hover:bg-primary-navy transition-colors cursor-pointer backdrop-blur-sm"
              >
                <Share2 className="w-5 h-5" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.header>

          {/* Details Column */}
          <motion.main
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.08, ease: SMOOTH_EASE }}
            className="flex-1 px-5 lg:px-0 -mt-6 lg:mt-0 relative z-10 flex flex-col gap-5 lg:col-span-6"
          >
            <div className="flex flex-col gap-1.5">
              <h1 className="font-headline text-3xl lg:text-4xl font-bold text-white leading-tight">
                {event.title}
              </h1>
              <p className="text-sm lg:text-base text-secondary-text">{event.subtitle}</p>
            </div>

            {alreadyRegistered && (
              <div className="rounded-xl bg-success-tint text-on-success-tint px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>You are registered for this event</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPassModalOpen(true)}
                  className="text-xs font-bold underline underline-offset-2 whitespace-nowrap cursor-pointer"
                >
                  View Pass
                </button>
              </div>
            )}

            {/* Metadata Rows */}
            <ul className="flex flex-col gap-3.5 pt-1">
              <li className="flex items-center gap-3 text-sm lg:text-base text-white">
                <Calendar className="w-5 h-5 text-secondary-text shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{event.dateFull}</span>
              </li>
              <li className="flex items-center gap-3 text-sm lg:text-base text-white">
                <MapPin className="w-5 h-5 text-secondary-text shrink-0" aria-hidden="true" />
                <span>{event.venue}</span>
              </li>
              <li className="flex items-center gap-3 text-sm lg:text-base text-white">
                <Users className="w-5 h-5 text-secondary-text shrink-0" aria-hidden="true" />
                <span>{event.format}</span>
              </li>
            </ul>

            <div className="h-px bg-border-navy" />

            {/* About */}
            <section className="flex flex-col gap-2">
              <h2 className="font-title text-base font-bold text-white">About the Event</h2>
              <p className="text-sm lg:text-[15px] text-secondary-text leading-relaxed">
                {event.about}
              </p>
            </section>

            {/* Animated Rules & Guidelines Accordion */}
            <section className="rounded-2xl bg-secondary-navy border border-border-navy overflow-hidden">
              <button
                type="button"
                onClick={() => setRulesOpen((prev) => !prev)}
                aria-expanded={rulesOpen}
                aria-controls="rules-content"
                className="w-full px-4 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-primary-navy/30 transition-colors"
              >
                <span className="font-title text-base font-bold text-white">
                  Rules &amp; Guidelines
                </span>
                <motion.span
                  animate={{ rotate: rulesOpen ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  className="inline-flex"
                >
                  <ChevronDown className="w-5 h-5 text-secondary-text" aria-hidden="true" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {rulesOpen && (
                  <motion.div
                    id="rules-content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-3 border-t border-border-navy">
                      <ul className="list-disc pl-5 flex flex-col gap-2 text-sm text-secondary-text leading-relaxed">
                        {event.rules.map((rule) => (
                          <li key={rule}>{rule}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* Desktop Primary CTA */}
            <div className="hidden lg:flex items-center gap-3 pt-2">
              {alreadyRegistered ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate({ name: 'my-events' })}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-primary-navy text-white text-[15px] font-semibold hover:brightness-110 transition-all cursor-pointer"
                >
                  Manage in My Events
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate({ name: 'register', eventId: event.id })}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-accent-red text-white text-[15px] font-semibold shadow-lg shadow-accent-red/25 hover:brightness-105 transition-all cursor-pointer"
                >
                  Register Now
                </motion.button>
              )}
            </div>
          </motion.main>
        </div>
      </div>

      {/* Mobile Fixed Bottom Register CTA */}
      <footer className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-dark-background/95 backdrop-blur-sm border-t border-border-navy px-5 py-3.5">
        {alreadyRegistered ? (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate({ name: 'my-events' })}
            className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-primary-navy text-white text-[15px] font-semibold transition-all cursor-pointer"
          >
            View in My Events
          </motion.button>
        ) : (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate({ name: 'register', eventId: event.id })}
            className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-accent-red text-white text-[15px] font-semibold shadow-lg shadow-accent-red/25 transition-all cursor-pointer"
          >
            Register Now
          </motion.button>
        )}
      </footer>
    </AppShell>
  );
};
