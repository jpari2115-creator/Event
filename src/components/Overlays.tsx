import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  CalendarDays,
  CalendarCheck2,
  CheckCheck,
  Compass,
  Home,
  LogOut,
  QrCode,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PWAInstallButton } from './PWAInstallButton';

const QR_MATRIX: number[][] = [
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1,0,0,1,0,1,1,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,1,1,0,0,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,0,1,1,0,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,1,1,0,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
  [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0],
  [1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,0,1,0,1],
  [0,1,0,0,1,0,0,1,1,0,0,1,0,0,1,0,1,1,0,1,0],
  [1,1,0,1,1,0,1,0,1,1,1,0,1,1,0,1,0,0,1,1,1],
  [0,0,1,0,0,1,0,1,0,0,1,1,0,1,1,0,1,1,0,0,0],
  [1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,0,1,0,1,1,1],
  [0,0,0,0,0,0,0,0,1,1,0,0,1,1,0,1,0,1,0,0,1],
  [1,1,1,1,1,1,1,0,0,1,1,1,0,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,1,0,0,1,1,1,0,1,0,0,0,1,0],
  [1,0,1,1,1,0,1,0,1,1,0,0,1,0,1,1,1,1,0,1,1],
  [1,0,1,1,1,0,1,0,0,0,1,1,0,1,0,0,1,0,1,0,0],
  [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,1,0,1,1,1,1],
  [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,1,0,0,0,1],
  [1,1,1,1,1,1,1,0,1,1,1,0,1,0,1,1,0,1,1,1,0],
];

export const Overlays: React.FC = () => {
  const {
    isMenuOpen,
    setIsMenuOpen,
    isNotificationsOpen,
    setIsNotificationsOpen,
    isPassModalOpen,
    setIsPassModalOpen,
    announcements,
    markAllAnnouncementsRead,
    navigate,
    logout,
    isOwner,
    isAuthenticated,
    profile,
    registrations,
    toast,
  } = useApp();

  return (
    <>
      {/* Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <div
            className="fixed inset-0 z-50 flex"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-label="Close menu backdrop"
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-80 max-w-[85vw] bg-dark-background border-r border-border-navy h-full flex flex-col justify-between p-6 shadow-2xl"
            >
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-headline text-2xl font-bold tracking-wider text-white block">
                      PRAWAAH
                    </span>
                    <span className="text-xs text-secondary-text">
                      Miranda House × NCWEB
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 rounded-full bg-secondary-navy text-white flex items-center justify-center hover:bg-primary-navy transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="h-px bg-border-navy" />

                <nav className="flex flex-col gap-1">
                  {[
                    { label: 'Home', icon: Home, route: 'home' as const },
                    { label: 'Explore Competitions', icon: Compass, route: 'explore' as const },
                    { label: 'My Events & Pass', icon: CalendarCheck2, route: 'my-events' as const },
                    { label: 'Event Schedule', icon: CalendarDays, route: 'schedule' as const },
                    { label: 'Student Profile', icon: User, route: 'profile' as const },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.route}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate({ name: item.route })}
                        className="w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center gap-3.5 text-sm font-medium text-white hover:bg-secondary-navy transition-colors cursor-pointer text-left"
                      >
                        <Icon className="w-5 h-5 text-secondary-text shrink-0" />
                        <span>{item.label}</span>
                      </motion.button>
                    );
                  })}
                </nav>

                <div className="h-px bg-border-navy" />

                <div className="flex flex-col gap-1">
                  <p className="px-3 text-xs font-medium text-secondary-text mb-1">
                    Festival Experience
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsPassModalOpen(true);
                    }}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center gap-3.5 text-sm font-medium text-white hover:bg-secondary-navy transition-colors cursor-pointer text-left"
                  >
                    <QrCode className="w-5 h-5 text-secondary-text shrink-0" />
                    <span>Digital Entry Pass</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'splash' })}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center gap-3.5 text-sm font-medium text-white hover:bg-secondary-navy transition-colors cursor-pointer text-left"
                  >
                    <Sparkles className="w-5 h-5 text-secondary-text shrink-0" />
                    <span>View Splash Screen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'welcome' })}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center gap-3.5 text-sm font-medium text-white hover:bg-secondary-navy transition-colors cursor-pointer text-left"
                  >
                    <Compass className="w-5 h-5 text-secondary-text shrink-0" />
                    <span>Onboarding Welcome</span>
                  </button>
                  <PWAInstallButton variant="menu" onAction={() => setIsMenuOpen(false)} />
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'admin' })}
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center gap-3.5 text-sm font-semibold text-white hover:bg-secondary-navy transition-colors cursor-pointer text-left"
                    >
                      <ShieldCheck className="w-5 h-5 text-accent-red shrink-0" />
                      <span>Organizer Dashboard</span>
                    </button>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void logout()}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-secondary-navy border border-border-navy text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-accent-red hover:border-accent-red transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{isAuthenticated ? 'Log Out' : 'Log In with Gmail'}</span>
              </button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Notifications Sheet */}
      <AnimatePresence>
        {isNotificationsOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Festival announcements"
          >
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-label="Close notifications backdrop"
              onClick={() => setIsNotificationsOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="relative z-10 w-full max-w-md bg-secondary-navy border border-border-navy rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="w-10 h-1 bg-border-navy rounded-full mx-auto mt-3 sm:hidden" />
              <div className="px-5 py-4 border-b border-border-navy flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Bell className="w-5 h-5 text-accent-red" />
                  <h2 className="font-headline text-xl font-bold text-white">Announcements</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={markAllAnnouncementsRead}
                    className="text-xs font-medium text-secondary-text hover:text-white flex items-center gap-1 px-2 py-1 rounded cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Mark read</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsNotificationsOpen(false)}
                    aria-label="Close notifications"
                    className="w-9 h-9 rounded-full bg-dark-background text-white flex items-center justify-center hover:bg-primary-navy transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="max-h-[60vh] overflow-y-auto divide-y divide-border-navy">
                {announcements.map((item) => (
                  <div
                    key={item.id}
                    className={`px-5 py-4 flex flex-col gap-1 ${
                      item.read ? 'opacity-75' : 'bg-primary-navy/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <span className="text-xs text-secondary-text shrink-0">{item.time}</span>
                    </div>
                    <p className="text-sm text-secondary-text leading-relaxed">{item.message}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Digital Entry Pass QR Modal */}
      <AnimatePresence>
        {isPassModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Festival Entry Pass"
          >
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-label="Close pass backdrop"
              onClick={() => setIsPassModalOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="relative z-10 w-full max-w-sm bg-dark-background border border-border-navy rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-4 bg-primary-navy flex items-center justify-between">
                <div>
                  <p className="font-headline text-xl font-bold text-white tracking-wider">
                    PRAWAAH 2025
                  </p>
                  <p className="text-xs text-secondary-text">Miranda House × NCWEB Entry Pass</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPassModalOpen(false)}
                  aria-label="Close entry pass"
                  className="w-9 h-9 rounded-full bg-dark-background/50 text-white flex items-center justify-center hover:bg-dark-background transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 flex flex-col items-center text-center gap-4">
                <div className="p-4 rounded-2xl bg-white shadow-inner">
                  <svg
                    viewBox="0 0 21 21"
                    className="w-44 h-44"
                    role="img"
                    aria-label={`QR code for pass ${profile.passId}`}
                  >
                    <rect width="21" height="21" fill="#FFFFFF" />
                    {QR_MATRIX.map((row, r) =>
                      row.map((cell, c) =>
                        cell === 1 ? (
                          <rect
                            key={`${r}-${c}`}
                            x={c}
                            y={r}
                            width="1"
                            height="1"
                            fill="#061629"
                          />
                        ) : null
                      )
                    )}
                  </svg>
                </div>

                <div className="flex flex-col gap-0.5">
                  <p className="text-xs text-secondary-text">Participation ID</p>
                  <p className="text-xl font-bold text-white tabular-nums tracking-wider">
                    {profile.passId}
                  </p>
                  <p className="text-sm font-medium text-white mt-1">{profile.name}</p>
                  <p className="text-xs text-secondary-text">
                    {profile.college} · {profile.course}
                  </p>
                </div>

                <div className="w-full rounded-xl bg-secondary-navy border border-border-navy px-4 py-3 text-left flex flex-col gap-1">
                  <span className="text-xs text-secondary-text">
                    Valid for {registrations.length} registered{' '}
                    {registrations.length === 1 ? 'event' : 'events'}
                  </span>
                  <p className="text-xs text-white leading-relaxed">
                    {registrations.length > 0
                      ? registrations.map((r) => r.eventTitle).join(' · ')
                      : 'No events registered yet.'}
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setIsPassModalOpen(false)}
                  className="w-full py-3 rounded-full bg-accent-red text-white text-sm font-semibold hover:brightness-105 transition-all cursor-pointer"
                >
                  Done
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Spring Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-full bg-surface-white text-on-surface-white border border-border-light shadow-xl text-sm font-medium whitespace-nowrap"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
