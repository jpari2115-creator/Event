import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, CalendarCheck2, Home, Search, User } from 'lucide-react';
import { RouteName, useApp } from '../context/AppContext';
import { PWAInstallButton } from './PWAInstallButton';

interface AppShellProps {
  children: React.ReactNode;
  activeTab?: 'home' | 'explore' | 'my-events' | 'schedule' | 'profile';
  hideBottomNav?: boolean;
  hideDesktopHeader?: boolean;
}

const NAV_ITEMS: Array<{
  id: 'home' | 'explore' | 'my-events' | 'schedule' | 'profile';
  label: string;
  route: RouteName;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}> = [
  { id: 'home', label: 'Home', route: 'home', icon: Home },
  { id: 'explore', label: 'Explore', route: 'explore', icon: Search },
  { id: 'my-events', label: 'My Events', route: 'my-events', icon: CalendarCheck2 },
  { id: 'schedule', label: 'Schedule', route: 'schedule', icon: CalendarDays },
  { id: 'profile', label: 'Profile', route: 'profile', icon: User },
];

export const AppShell: React.FC<AppShellProps> = ({
  children,
  activeTab,
  hideBottomNav = false,
  hideDesktopHeader = false,
}) => {
  const { navigate, isAuthenticated, logout } = useApp();

  return (
    <div className="min-h-screen w-full bg-dark-background text-on-dark-background flex flex-col">
      {/* Desktop Top Bar (3-zone contract) */}
      {!hideDesktopHeader && (
        <header className="hidden lg:block sticky top-0 z-40 bg-dark-background/95 backdrop-blur-md border-b border-border-navy">
          <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between gap-8">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate({ name: 'home' })}
              className="font-headline text-2xl font-bold tracking-wider text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red rounded"
            >
              PRAWAAH
            </motion.button>

            <nav aria-label="Desktop Navigation" className="flex items-center gap-7">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate({ name: item.route })}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red rounded ${
                      isActive ? 'text-white' : 'text-secondary-text hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-underline"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        aria-hidden="true"
                        className="absolute -bottom-[19px] inset-x-0 h-0.5 bg-accent-red rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <PWAInstallButton variant="header" />
              {isAuthenticated ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate({ name: 'explore' })}
                  className="px-5 py-2 rounded-full bg-accent-red text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:brightness-105 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Register
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={logout}
                  className="px-5 py-2 rounded-full bg-accent-red text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:brightness-105 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Log In
                </motion.button>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <div className={`flex-1 flex flex-col w-full ${hideBottomNav ? '' : 'pb-18 lg:pb-0'}`}>
        {children}
      </div>

      {/* Mobile Persistent Bottom Navigation */}
      {!hideBottomNav && (
        <nav
          aria-label="Primary Navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-white/95 backdrop-blur-md border-t border-border-light px-1.5 py-2 shadow-[0_-4px_16px_rgba(6,22,41,0.12)]"
        >
          <ul className="grid grid-cols-5 items-center max-w-lg mx-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigate({ name: item.route })}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative w-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy ${
                      isActive
                        ? 'text-accent-red'
                        : 'text-muted-text-light hover:text-primary-navy'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mobile-nav-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        aria-hidden="true"
                        className="w-10 h-1 rounded-full bg-accent-red/15 absolute top-0"
                      />
                    )}
                    <Icon className="w-[22px] h-[22px]" strokeWidth={isActive ? 2.4 : 1.9} />
                    <span className="text-[11px] font-medium leading-[14px] tracking-[0.2px] whitespace-nowrap">
                      {item.label}
                    </span>
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
};
