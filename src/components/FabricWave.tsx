import React from 'react';

interface FabricWaveProps {
  position: 'top' | 'bottom';
  className?: string;
}

export const FabricWave: React.FC<FabricWaveProps> = ({ position, className = '' }) => {
  if (position === 'top') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 inset-x-0 overflow-hidden opacity-45 ${className}`}
      >
        <svg
          viewBox="0 0 390 210"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path
            d="M-20 45C70 -10 175 85 280 28C338 -4 378 18 410 -8V0H-20V45Z"
            fill="#CB2124"
            fillOpacity="0.55"
          />
          <path
            d="M-20 95C95 25 190 120 315 55C360 32 390 42 410 25V0H-20V95Z"
            fill="#09386C"
            fillOpacity="0.65"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 inset-x-0 overflow-hidden opacity-45 ${className}`}
    >
      <svg
        viewBox="0 0 390 180"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path
          d="M-20 140C75 55 180 125 275 65C335 28 375 45 410 15V180H-20V140Z"
          fill="#CB2124"
          fillOpacity="0.5"
        />
        <path
          d="M-20 180C105 95 210 155 315 85C355 58 388 68 410 50V180H-20Z"
          fill="#09386C"
          fillOpacity="0.65"
        />
      </svg>
    </div>
  );
};
