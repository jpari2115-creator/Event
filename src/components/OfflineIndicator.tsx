import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-5 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 rounded-full bg-secondary-navy border border-accent-red/50 px-4 py-2 text-xs font-semibold text-white shadow-xl whitespace-nowrap"
    >
      <WifiOff className="w-3.5 h-3.5 text-accent-red shrink-0" aria-hidden="true" />
      <span>Offline mode — showing saved Prawaah data</span>
    </div>
  );
};
