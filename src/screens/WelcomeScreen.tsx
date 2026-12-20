import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES, WELCOME_SLIDES } from '../data/festivalData';
import { FabricWave } from '../components/FabricWave';
import { SafeImage } from '../components/SafeImage';

const COLLAGE_PANELS = [
  { src: IMAGES.catDance, alt: 'Classical and contemporary dance', offset: false },
  { src: IMAGES.catMusic, alt: 'Live vocals and stage music', offset: true },
  { src: IMAGES.catTheatre, alt: 'Dramatics and street theatre', offset: false },
  { src: IMAGES.catFineArts, alt: 'Fine arts and live painting', offset: true },
];

export const WelcomeScreen: React.FC = () => {
  const { navigate } = useApp();
  const [activeSlide, setActiveSlide] = useState(0);
  const current = WELCOME_SLIDES[activeSlide];

  return (
    <div className="min-h-screen w-full bg-dark-background text-white flex flex-col relative overflow-hidden">
      <FabricWave position="top" className="h-52 lg:h-64" />

      <div className="relative z-10 flex-1 w-full max-w-md lg:max-w-5xl mx-auto px-5 lg:px-8 py-10 lg:py-16 flex flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 justify-between">
        {/* Copy & Brand Column */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-3 lg:col-span-5 pt-2 lg:pt-0">
          <span className="text-sm text-secondary-text">Welcome to</span>
          <h1 className="font-headline text-4xl lg:text-6xl font-bold text-white tracking-wider">
            PRAWAAH
          </h1>
          <p className="text-base lg:text-lg text-white font-medium">{current.title}</p>
          <p className="text-sm text-secondary-text max-w-sm leading-relaxed">
            {current.caption}
          </p>
          <p className="text-xs text-secondary-text pt-1">Miranda House × NCWEB</p>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex flex-col items-start gap-3 pt-6 w-full max-w-xs">
            <button
              type="button"
              onClick={() => navigate({ name: 'home' })}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent-red text-white text-[15px] font-semibold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate({ name: 'login' })}
              className="text-sm text-secondary-text hover:text-white transition-colors cursor-pointer pl-1"
            >
              Already registered? Log In
            </button>
          </div>
        </div>

        {/* 4-Panel Cultural Art Collage */}
        <main className="my-auto py-8 lg:py-0 flex flex-col items-center gap-6 lg:col-span-7">
          <div className="grid grid-cols-4 gap-2.5 lg:gap-4 w-full h-80 lg:h-[420px]">
            {COLLAGE_PANELS.map((panel, index) => {
              const isSelected = activeSlide === index;
              return (
                <button
                  key={panel.alt}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Highlight ${panel.alt}`}
                  className={`rounded-2xl overflow-hidden border bg-secondary-navy h-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red ${
                    panel.offset ? 'translate-y-4 lg:translate-y-6' : ''
                  } ${
                    isSelected
                      ? 'border-accent-red ring-1 ring-accent-red/50 scale-[1.02]'
                      : 'border-border-navy opacity-85 hover:opacity-100'
                  }`}
                >
                  <SafeImage src={panel.src} alt={panel.alt} className="w-full h-full object-cover" />
                </button>
              );
            })}
          </div>

          {/* Pagination Dots */}
          <div
            className="flex items-center justify-center gap-2 pt-4 lg:pt-8"
            aria-label={`Onboarding step ${activeSlide + 1} of 4`}
          >
            {WELCOME_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  activeSlide === idx
                    ? 'w-7 bg-accent-red'
                    : 'w-2 bg-secondary-text/40 hover:bg-secondary-text/70'
                }`}
              />
            ))}
          </div>
        </main>

        {/* Mobile Bottom CTAs */}
        <footer className="lg:hidden flex flex-col items-center gap-4 pb-2">
          <button
            type="button"
            onClick={() => navigate({ name: 'home' })}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent-red text-white text-[15px] font-semibold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigate({ name: 'login' })}
            className="text-xs text-secondary-text hover:text-white transition-colors cursor-pointer py-1"
          >
            Already registered? Log In
          </button>
        </footer>
      </div>
    </div>
  );
};
