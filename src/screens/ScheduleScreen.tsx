import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SCHEDULE_DAYS } from '../data/festivalData';
import { AppShell } from '../components/AppShell';
import { FabricWave } from '../components/FabricWave';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const ScheduleScreen: React.FC = () => {
  const { navigate } = useApp();
  const [selectedDayId, setSelectedDayId] = useState<'21' | '22' | '23'>('22');

  const activeDay =
    SCHEDULE_DAYS.find((d) => d.id === selectedDayId) ?? SCHEDULE_DAYS[1];

  return (
    <AppShell activeTab="schedule">
      <div className="flex-1 w-full relative overflow-hidden">
        <div className="w-full max-w-4xl mx-auto px-5 lg:px-8 pt-6 lg:pt-10 pb-36 lg:pb-24 relative z-10 flex flex-col gap-8">
          {/* Header & Date Selector */}
          <header className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <h1 className="font-headline text-2xl lg:text-4xl font-bold text-white">
                Event Schedule
              </h1>
              <span className="px-3.5 py-1.5 rounded-full bg-secondary-navy border border-border-navy text-xs font-medium text-secondary-text whitespace-nowrap">
                Miranda House
              </span>
            </div>

            {/* 3-Day Date Selector with shared layoutId indicator */}
            <div
              role="tablist"
              aria-label="Festival dates"
              className="grid grid-cols-3 gap-2.5 lg:gap-4 max-w-lg tabular-nums"
            >
              {SCHEDULE_DAYS.map((day) => {
                const isSelected = day.id === selectedDayId;
                return (
                  <button
                    key={day.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDayId(day.id)}
                    className={`relative z-10 py-3.5 px-2 rounded-2xl flex flex-col items-center gap-0.5 transition-colors duration-150 cursor-pointer ${
                      isSelected ? 'text-white' : 'text-white hover:text-white'
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="schedule-day-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        className="absolute inset-0 rounded-2xl bg-accent-red shadow-lg shadow-accent-red/20 -z-10"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-secondary-navy border border-border-navy -z-10"
                      />
                    )}
                    <span className="font-title text-base font-bold">{day.dateLabel}</span>
                    <span
                      className={`text-xs ${
                        isSelected ? 'text-white/90' : 'text-secondary-text'
                      }`}
                    >
                      {day.dayShort}
                    </span>
                  </button>
                );
              })}
            </div>
          </header>

          {/* Animated Timeline Content */}
          <main className="pl-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeDay.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                className="relative pl-7 flex flex-col gap-8 border-l-2 border-border-navy ml-1.5"
              >
                {activeDay.items.map((item, idx) => {
                  const isClickable = Boolean(item.eventId);
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.06, ease: SMOOTH_EASE }}
                      className="relative flex flex-col gap-1"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 460,
                          damping: 22,
                          delay: 0.05 + idx * 0.06,
                        }}
                        aria-hidden="true"
                        className="absolute -left-[35px] top-1.5 w-3.5 h-3.5 rounded-full bg-accent-red ring-4 ring-dark-background"
                      />
                      <span className="text-sm font-semibold text-white tabular-nums">
                        {item.time}
                      </span>
                      {isClickable ? (
                        <button
                          type="button"
                          onClick={() =>
                            navigate({ name: 'event-detail', eventId: item.eventId })
                          }
                          className="group text-left flex items-center justify-between gap-4 rounded-xl py-1 pr-2 -ml-1 pl-1 hover:bg-secondary-navy/60 transition-colors cursor-pointer"
                        >
                          <div className="flex flex-col gap-0.5">
                            <h2 className="font-title text-base lg:text-lg font-bold text-white group-hover:text-accent-red transition-colors">
                              {item.title}
                            </h2>
                            <p className="text-xs lg:text-sm text-secondary-text">
                              {item.subtitle}
                            </p>
                          </div>
                          <ChevronRight
                            className="w-5 h-5 text-secondary-text group-hover:text-white shrink-0 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <div className="flex flex-col gap-0.5 py-1">
                          <h2 className="font-title text-base lg:text-lg font-bold text-white">
                            {item.title}
                          </h2>
                          <p className="text-xs lg:text-sm text-secondary-text">
                            {item.subtitle}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {/* Bottom Subtle Crimson Fabric Wave */}
        <FabricWave position="bottom" className="h-32 lg:h-40 opacity-35" />
      </div>
    </AppShell>
  );
};
