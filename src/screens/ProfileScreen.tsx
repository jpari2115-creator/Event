import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  CalendarCheck2,
  Camera,
  ChevronRight,
  HelpCircle,
  Info,
  LogOut,
  Settings,
  ShieldCheck,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppShell } from '../components/AppShell';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { usePWAInstall } from '../hooks/usePWAInstall';

type ProfileModalType = 'settings' | 'help' | 'about' | null;

export const ProfileScreen: React.FC = () => {
  const {
    profile,
    updateProfile,
    registrations,
    navigate,
    logout,
    isOwner,
    isAuthenticated,
    setIsNotificationsOpen,
    setIsPassModalOpen,
    showToast,
  } = useApp();

  const [modal, setModal] = useState<ProfileModalType>(null);
  const { isInstallable, isInstalled, isIOS } = usePWAInstall();
  const showInstallItem = !isInstalled && (isInstallable || isIOS);
  const [editName, setEditName] = useState(profile.name);
  const [editCollege, setEditCollege] = useState(profile.college);
  const [editCourse, setEditCourse] = useState(profile.course);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please choose a valid image file.');
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      showToast('Photo must be smaller than 4 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        void updateProfile({ avatarUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    void updateProfile({ avatarUrl: undefined });
  };

  const openSettings = () => {
    setEditName(profile.name);
    setEditCollege(profile.college);
    setEditCourse(profile.course);
    setModal('settings');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName.trim() || profile.name,
      college: editCollege.trim() || profile.college,
      course: editCourse.trim() || profile.course,
    });
    setModal(null);
  };

  const passPrefix = profile.passId.split('-')[0] ?? 'MH2025';
  const passSuffix = profile.passId.split('-')[1] ?? '0427';

  return (
    <AppShell activeTab="profile">
      <div className="w-full max-w-md lg:max-w-2xl mx-auto px-5 lg:px-8 pt-6 lg:pt-10 pb-10 flex flex-col gap-6">
        {/* Top Header */}
        <header className="flex items-center justify-between">
          <h1 className="font-headline text-2xl lg:text-4xl font-bold text-white">
            Profile
          </h1>
          <button
            type="button"
            onClick={openSettings}
            aria-label="Settings"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary-navy text-white border border-border-navy hover:bg-primary-navy transition-colors cursor-pointer"
          >
            <Settings className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Student Identity Block */}
        <section className="flex flex-col items-center text-center gap-3.5 pt-2">
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoSelect}
            className="hidden"
          />

          <div className="relative">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => photoInputRef.current?.click()}
              aria-label={profile.avatarUrl ? 'Change profile photo' : 'Upload profile photo'}
              className="w-24 h-24 rounded-full bg-surface-white text-dark-background flex items-center justify-center border-4 border-primary-navy shadow-lg overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red"
            >
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-12 h-12" strokeWidth={1.8} aria-hidden="true" />
              )}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => photoInputRef.current?.click()}
              aria-label="Upload photo"
              className="absolute -bottom-0.5 -right-0.5 w-9 h-9 rounded-full bg-accent-red text-white border-2 border-dark-background flex items-center justify-center shadow-md hover:brightness-110 transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <h2 className="font-headline text-2xl font-bold text-white">
              {profile.name}
            </h2>
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              className="text-xs font-medium text-secondary-text hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              {profile.avatarUrl ? 'Change Photo' : 'Upload Photo'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full pt-2 tabular-nums">
            <button
              type="button"
              onClick={() => navigate({ name: 'my-events' })}
              className="rounded-2xl bg-secondary-navy border border-border-navy p-4 flex flex-col items-center gap-0.5 hover:border-primary-navy transition-colors cursor-pointer"
            >
              <span className="font-title text-xl font-bold text-white">
                {registrations.length}
              </span>
              <span className="text-xs text-secondary-text">Registered Events</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPassModalOpen(true)}
              className="rounded-2xl bg-secondary-navy border border-border-navy p-4 flex flex-col items-center gap-0.5 hover:border-primary-navy transition-colors cursor-pointer"
            >
              <span className="font-title text-xl font-bold text-white">
                {passPrefix}
              </span>
              <span className="text-xs text-secondary-text">Pass #{passSuffix}</span>
            </button>
          </div>
        </section>

        {/* Profile Menu */}
        <nav aria-label="Profile menu" className="w-full pt-1">
          <ul className="divide-y divide-border-navy border-t border-b border-border-navy">
            <li>
              <button
                type="button"
                onClick={() => navigate({ name: 'my-events' })}
                className="w-full py-4 flex items-center justify-between text-white hover:text-accent-red transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3.5">
                  <CalendarCheck2 className="w-5 h-5 text-secondary-text" aria-hidden="true" />
                  <span className="text-sm">My Registrations</span>
                </span>
                <ChevronRight className="w-5 h-5 text-secondary-text" aria-hidden="true" />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setIsNotificationsOpen(true)}
                className="w-full py-4 flex items-center justify-between text-white hover:text-accent-red transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3.5">
                  <Bell className="w-5 h-5 text-secondary-text" aria-hidden="true" />
                  <span className="text-sm">Notifications</span>
                </span>
                <ChevronRight className="w-5 h-5 text-secondary-text" aria-hidden="true" />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setModal('help')}
                className="w-full py-4 flex items-center justify-between text-white hover:text-accent-red transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3.5">
                  <HelpCircle className="w-5 h-5 text-secondary-text" aria-hidden="true" />
                  <span className="text-sm">Help &amp; Support</span>
                </span>
                <ChevronRight className="w-5 h-5 text-secondary-text" aria-hidden="true" />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setModal('about')}
                className="w-full py-4 flex items-center justify-between text-white hover:text-accent-red transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3.5">
                  <Info className="w-5 h-5 text-secondary-text" aria-hidden="true" />
                  <span className="text-sm">About Prawaah</span>
                </span>
                <ChevronRight className="w-5 h-5 text-secondary-text" aria-hidden="true" />
              </button>
            </li>
            {showInstallItem && (
              <li>
                <PWAInstallButton variant="profile" />
              </li>
            )}
            {isOwner && (
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'admin' })}
                  className="w-full py-4 flex items-center justify-between text-white hover:text-accent-red transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3.5">
                    <ShieldCheck className="w-5 h-5 text-accent-red" aria-hidden="true" />
                    <span className="text-sm font-semibold">Organizer Dashboard</span>
                  </span>
                  <ChevronRight className="w-5 h-5 text-secondary-text" aria-hidden="true" />
                </button>
              </li>
            )}
            <li>
              <button
                type="button"
                onClick={() => void logout()}
                className="w-full py-4 flex items-center justify-between text-white hover:text-secondary-text transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-accent-red text-white inline-flex items-center justify-center">
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium">
                    {isAuthenticated ? 'Log Out' : 'Log In with Gmail'}
                  </span>
                </span>
                <ChevronRight className="w-5 h-5 text-secondary-text" aria-hidden="true" />
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Settings / Help / About Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close modal backdrop"
            onClick={() => setModal(null)}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs cursor-pointer"
          />
          <div className="relative z-10 w-full max-w-md bg-secondary-navy border border-border-navy rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-border-navy flex items-center justify-between">
              <h2 className="font-headline text-xl font-bold text-white">
                {modal === 'settings'
                  ? 'Edit Profile'
                  : modal === 'help'
                  ? 'Help & Support'
                  : 'About Prawaah'}
              </h2>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-dark-background text-white flex items-center justify-center hover:bg-primary-navy transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modal === 'settings' && (
              <form onSubmit={handleSaveSettings} className="p-5 flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-secondary-text">Full Name</span>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-background border border-border-navy text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-red"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-secondary-text">College</span>
                  <input
                    type="text"
                    required
                    value={editCollege}
                    onChange={(e) => setEditCollege(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-background border border-border-navy text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-red"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-secondary-text">Course</span>
                  <input
                    type="text"
                    required
                    value={editCourse}
                    onChange={(e) => setEditCourse(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-background border border-border-navy text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-red"
                  />
                </label>
                {profile.avatarUrl && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="w-full py-2.5 rounded-full bg-dark-background border border-border-navy text-xs font-semibold text-secondary-text hover:text-accent-red hover:border-accent-red transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Remove Profile Photo</span>
                  </button>
                )}
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-accent-red text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Save Changes
                </button>
              </form>
            )}

            {modal === 'help' && (
              <div className="p-5 flex flex-col gap-3 text-sm text-secondary-text leading-relaxed">
                <p>
                  <span className="text-white font-semibold">Reporting Desk:</span> Green Room B,
                  Miranda House Main Auditorium (45 minutes before your slot).
                </p>
                <p>
                  <span className="text-white font-semibold">Coordinator Contact:</span>{' '}
                  prawaah.malhaar@mirandahouse.ac.in
                </p>
                <p>
                  <span className="text-white font-semibold">Valid ID Required:</span> Please carry
                  your Miranda House, DU, or NCWEB student identity card along with your digital
                  entry pass QR code.
                </p>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="mt-2 w-full py-3 rounded-full bg-primary-navy text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}

            {modal === 'about' && (
              <div className="p-5 flex flex-col gap-3 text-sm text-secondary-text leading-relaxed">
                <p className="text-white font-headline text-lg font-bold">
                  PRAWAAH 2025
                </p>
                <p>
                  Prawaah is the annual cultural festival hosted jointly by Miranda House and
                  NCWEB, celebrating music, dance, street theatre, fine arts, fashion, and
                  documentary photography across three days (21–23 March 2025).
                </p>
                <p>
                  Organised by Prawaah with student societies from across the University of Delhi.
                </p>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="mt-2 w-full py-3 rounded-full bg-primary-navy text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
};
