import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/festivalData';
import { SafeImage } from '../components/SafeImage';

export const SplashScreen: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Enter Prawaah Festival App"
      onClick={() => navigate({ name: 'welcome' })}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate({ name: 'welcome' });
        }
      }}
      className="min-h-screen w-full bg-dark-background flex flex-col justify-between relative overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-red"
    >
      {/* Full-Bleed Splash Artwork */}
      <SafeImage
        src={IMAGES.splashStage}
        alt="Indian classical dancer in flowing crimson silk above Miranda House heritage silhouette"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-dark-background/70 via-dark-background/30 to-dark-background/85"
      />

      {/* Top Tag */}
      <div className="relative z-10 px-6 pt-10 flex justify-center">
        <span className="px-4 py-1.5 rounded-full bg-dark-background/75 border border-border-navy text-xs font-medium text-secondary-text backdrop-blur-sm">
          Miranda House × NCWEB
        </span>
      </div>

      {/* Center Brand Lockup */}
      <main className="relative z-10 px-6 my-auto pt-20 flex flex-col items-center text-center gap-3">
        <h1 className="font-headline text-5xl sm:text-6xl font-bold text-white tracking-[0.18em]">
          PRAWAAH
        </h1>
        <p className="text-base sm:text-lg text-white/95 font-normal">
          A Celebration of Culture &amp; Expression
        </p>
      </main>

      {/* Bottom Enter Prompt */}
      <footer className="relative z-10 px-6 pb-10 flex flex-col items-center gap-3">
        <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-background/80 border border-border-navy text-sm font-medium text-white backdrop-blur-sm hover:bg-accent-red hover:border-accent-red transition-colors duration-150">
          <span>Tap to Enter</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </footer>
    </div>
  );
};
