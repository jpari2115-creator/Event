import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: 'top' | 'center';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-secondary-navy via-primary-navy/60 to-dark-background text-secondary-text ${className}`}
      >
        <Sparkles className="w-6 h-6 text-accent-red/80 mb-1" aria-hidden="true" />
        <span className="text-[10px] font-medium px-2 text-center leading-tight line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${objectPosition === 'top' ? 'object-top' : 'object-center'}`}
    />
  );
};
