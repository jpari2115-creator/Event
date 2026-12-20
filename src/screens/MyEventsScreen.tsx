import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileAudio, QrCode, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/festivalData';
import { AppShell } from '../components/AppShell';
import { SafeImage } from '../components/SafeImage';

type MyEventsTab = 'registered' | 'performance' | 'history';
const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const MyEventsScreen: React.FC = () => {
  const {
    registrations,
    removeRegistration,
    profile,
    navigate,
    setIsPassModalOpen,
    audioUpload,
    setAudioUpload,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<MyEventsTab>('registered');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    setAudioUpload({
      fileName: file.name,
      fileSizeLabel: `${sizeMb} MB`,
      uploadedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      }),
    });
    showToast(`Uploaded ${file.name}`);
    e.target.value = '';
  };

  return (
    <AppShell activeTab="my-events">
      <div className="w-full max-w-5xl mx-auto px-5 lg:px-8 pt-6 lg:pt-10 pb-10 flex flex-col gap-6">
        {/* Header */}
        <header className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <h1 className="font-headline text-2xl lg:text-4xl font-bold text-white">
              My Events
            </h1>
            <span className="px-3.5 py-1.5 rounded-full bg-secondary-navy border border-border-navy text-xs font-medium text-secondary-text tabular-nums whitespace-nowrap">
              ID: {profile.passId}
            </span>
          </div>

          {/* Horizontal Tab Bar with shared layoutId indicator */}
          <div
            role="tablist"
            aria-label="My Events sections"
            className="grid grid-cols-3 gap-1 p-1 rounded-full bg-secondary-navy border border-border-navy max-w-lg"
          >
            {(
              [
                { id: 'registered', label: 'Registered' },
                { id: 'performance', label: 'Performance' },
                { id: 'history', label: 'History' },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 px-3 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    selected ? 'text-white' : 'text-secondary-text hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="my-events-tab-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-accent-red -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Tab Panels */}
        <main className="flex flex-col gap-4">
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === 'registered' && (
              <motion.div
                key="registered"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="flex flex-col gap-4"
              >
                {registrations.length === 0 ? (
                  <div className="rounded-2xl bg-secondary-navy border border-border-navy p-8 flex flex-col items-center text-center gap-3">
                    <p className="text-base font-semibold text-white">No registered events yet</p>
                    <p className="text-sm text-secondary-text max-w-sm">
                      Browse Prawaah 2025 competitions and register solo or with your college troupe.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'explore' })}
                      className="px-6 py-2.5 rounded-full bg-accent-red text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Explore Competitions
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                    <AnimatePresence mode="popLayout">
                      {registrations.map((reg) => (
                        <motion.article
                          layout
                          key={reg.id}
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                          className="rounded-2xl bg-surface-white text-on-surface-white p-3.5 border border-border-light flex items-center gap-3.5"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              navigate({ name: 'event-detail', eventId: reg.eventId })
                            }
                            className="shrink-0 rounded-xl overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy"
                          >
                            <SafeImage
                              src={reg.image}
                              alt={reg.eventTitle}
                              objectPosition={reg.imagePosition}
                              className="w-20 h-20 object-cover"
                            />
                          </button>

                          <div className="flex-1 min-w-0 flex flex-col gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                navigate({ name: 'event-detail', eventId: reg.eventId })
                              }
                              className="text-left cursor-pointer group"
                            >
                              <h2 className="font-title text-base font-bold text-on-surface-white truncate group-hover:text-primary-navy transition-colors">
                                {reg.eventTitle}
                              </h2>
                              <p className="text-xs text-muted-text-light tabular-nums truncate">
                                {reg.dateLabel}
                              </p>
                            </button>
                            <div className="pt-1 flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-on-success-tint">
                                Registered · {reg.venue}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeRegistration(reg.eventId)}
                                aria-label={`Cancel registration for ${reg.eventTitle}`}
                                className="text-xs text-muted-text-light hover:text-accent-red transition-colors cursor-pointer px-1.5 py-0.5 rounded"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        </motion.article>
                      ))}
                    </AnimatePresence>
                  </div>
                )}

                {/* Festival Entry Pass Summary */}
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setIsPassModalOpen(true)}
                  className="w-full text-left rounded-2xl bg-secondary-navy border border-border-navy p-4 lg:p-5 flex items-center justify-between gap-3 hover:border-primary-navy hover:bg-primary-navy/40 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-11 h-11 rounded-full bg-primary-navy text-white inline-flex items-center justify-center shrink-0">
                      <QrCode className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-title text-base font-bold text-white">
                        Festival Entry Pass
                      </span>
                      <span className="text-xs text-secondary-text truncate">
                        Valid for all {registrations.length} registered{' '}
                        {registrations.length === 1 ? 'event' : 'events'} · Tap to view QR
                      </span>
                    </div>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-accent-red text-white text-[11px] font-semibold shrink-0">
                    Active
                  </span>
                </motion.button>
              </motion.div>
            )}

            {activeTab === 'performance' && (
              <motion.div
                key="performance"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-4"
              >
                <article className="rounded-2xl bg-secondary-navy text-white p-5 border border-border-navy flex flex-col gap-4">
                  <header className="flex items-center justify-between gap-3">
                    <SafeImage
                      src={IMAGES.catDance}
                      alt="Classical Solo Audition"
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <h2 className="font-title text-base font-bold text-white truncate">
                        Classical Solo Audition
                      </h2>
                      <p className="text-xs text-secondary-text tabular-nums">
                        Reporting Time: 1:15 PM · Green Room B
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-accent-red text-white text-[11px] font-semibold shrink-0 tabular-nums">
                      Slot #09
                    </span>
                  </header>

                  <p className="text-sm text-secondary-text leading-relaxed">
                    Upload your backing audio track (MP3, max 4 mins) before stage check-in.
                  </p>

                  <AnimatePresence initial={false}>
                    {audioUpload && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        className="rounded-xl bg-dark-background border border-border-navy px-4 py-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <FileAudio className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {audioUpload.fileName}
                            </p>
                            <p className="text-xs text-secondary-text tabular-nums">
                              {audioUpload.fileSizeLabel} · Uploaded {audioUpload.uploadedAt}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setAudioUpload(null);
                            showToast('Audio track removed.');
                          }}
                          aria-label="Remove uploaded audio track"
                          className="w-9 h-9 rounded-full flex items-center justify-center text-secondary-text hover:text-accent-red hover:bg-secondary-navy transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*,.mp3,.wav,.m4a"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  <footer className="flex justify-end">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-red text-white text-sm font-semibold hover:brightness-105 transition-all cursor-pointer"
                    >
                      <Upload className="w-4 h-4" aria-hidden="true" />
                      <span>{audioUpload ? 'Replace Audio Track' : 'Upload Audio Track'}</span>
                    </motion.button>
                  </footer>
                </article>
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-4"
              >
                <article className="rounded-2xl bg-secondary-navy text-white p-4 border border-border-navy flex items-center justify-between gap-3.5">
                  <SafeImage
                    src={IMAGES.eventGroupDance}
                    alt="Prawaah 2024 Folk Dance"
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <h2 className="font-title text-base font-bold text-white truncate">
                      Prawaah 2024 · Folk Dance
                    </h2>
                    <p className="text-xs text-secondary-text truncate">
                      Miranda House Troupe · Finalist
                    </p>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-primary-navy text-white text-[11px] font-semibold shrink-0 whitespace-nowrap">
                    2nd Place
                  </span>
                </article>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </AppShell>
  );
};
