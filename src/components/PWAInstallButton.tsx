import React, { useState } from 'react';
import { ChevronRight, Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'menu' | 'profile';
  onAction?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  onAction,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      onAction?.();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const renderTrigger = () => {
    if (variant === 'profile') {
      return (
        <button
          type="button"
          onClick={() => void handleClick()}
          className="w-full py-4 flex items-center justify-between text-white hover:text-accent-red transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-3.5">
            <Download className="w-5 h-5 text-accent-red" aria-hidden="true" />
            <span className="text-sm font-medium">
              {isInstallable ? 'Install Prawaah App' : 'Install on iPhone / iPad'}
            </span>
          </span>
          <ChevronRight className="w-5 h-5 text-secondary-text" aria-hidden="true" />
        </button>
      );
    }

    if (variant === 'menu') {
      return (
        <button
          type="button"
          onClick={() => void handleClick()}
          className="w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center gap-3.5 text-sm font-medium text-white hover:bg-secondary-navy transition-colors cursor-pointer text-left"
        >
          <Download className="w-5 h-5 text-accent-red shrink-0" aria-hidden="true" />
          <span>{isInstallable ? 'Install Prawaah App' : 'Install on iOS'}</span>
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={() => void handleClick()}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-secondary-navy border border-border-navy text-white text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-primary-navy transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red"
      >
        <Download className="w-3.5 h-3.5 text-accent-red" aria-hidden="true" />
        <span>{isInstallable ? 'Install App' : 'Install iOS'}</span>
      </button>
    );
  };

  return (
    <>
      {renderTrigger()}

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Install Prawaah on iPhone or iPad"
        >
          <button
            type="button"
            aria-label="Close install guide backdrop"
            onClick={() => setShowIOSGuide(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs cursor-pointer"
          />
          <div className="relative z-10 w-full max-w-sm rounded-2xl bg-secondary-navy border border-border-navy p-5 shadow-2xl text-white flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-headline text-xl font-bold">Install Prawaah</h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close install guide"
                className="w-9 h-9 rounded-full bg-dark-background text-white flex items-center justify-center hover:bg-primary-navy transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-2.5 text-sm text-secondary-text leading-relaxed">
              <p className="flex items-center gap-2">
                <span className="text-white font-semibold">1.</span>
                <span>Tap the</span>
                <Share className="w-4 h-4 text-white inline shrink-0" aria-hidden="true" />
                <span className="text-white font-semibold">Share</span>
                <span>button in Safari.</span>
              </p>
              <p>
                <span className="text-white font-semibold">2.</span> Scroll down and tap{' '}
                <span className="text-white font-semibold">Add to Home Screen</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 rounded-full bg-accent-red text-white text-sm font-semibold hover:brightness-105 transition-all cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};
