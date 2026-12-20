import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BadgeInfo,
  Building2,
  Check,
  Mail,
  Minus,
  Phone,
  Plus,
  User,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EVENTS } from '../data/festivalData';
import { AppShell } from '../components/AppShell';
import { SafeImage } from '../components/SafeImage';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const RegistrationScreen: React.FC = () => {
  const { route, navigate, goBack, profile, addRegistration } = useApp();

  const eventKey = route.eventId && EVENTS[route.eventId] ? route.eventId : 'dance';
  const event = EVENTS[eventKey];

  const [entryType, setEntryType] = useState<'individual' | 'team'>(event.defaultEntryType);
  const [fullName, setFullName] = useState(
    profile.name && profile.name !== 'Guest Participant' ? profile.name : ''
  );
  const [college, setCollege] = useState(profile.college || '');
  const [email, setEmail] = useState(profile.email || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [teamCount, setTeamCount] = useState(4);
  const [teamMembers, setTeamMembers] = useState(
    profile.name && profile.name !== 'Guest Participant' ? `${profile.name} (Lead)` : ''
  );
  const [teamPhones, setTeamPhones] = useState(profile.phone || '');
  // Unchecked by default so Submit Registration unlocks only after user agrees
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed || submitting) return;

    setSubmitting(true);
    try {
      const record = await addRegistration({
        eventId: event.id,
        eventTitle: event.title,
        dateLabel: event.dateFull,
        venue: event.venue,
        image: event.image,
        imagePosition: event.imagePosition,
        entryType,
        participantName: fullName.trim() || profile.name,
        college: college.trim() || profile.college,
        email: email.trim() || profile.email,
        phone: entryType === 'team' ? teamPhones.trim() : phone.trim(),
        teamCount: entryType === 'team' ? teamCount : undefined,
        teamMembers: entryType === 'team' ? teamMembers.trim() : undefined,
      });

      navigate({
        name: 'registration-success',
        eventId: event.id,
        lastParticipationId: record.participationId,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell hideBottomNav>
      <div className="flex-1 w-full max-w-md lg:max-w-2xl mx-auto flex flex-col lg:py-10">
        {/* Top Header */}
        <header className="px-5 lg:px-0 pt-6 lg:pt-0 pb-5 flex items-center gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={goBack}
            aria-label="Back to Event Detail"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary-navy text-white hover:bg-primary-navy transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </motion.button>
          <h1 className="font-headline text-2xl lg:text-3xl font-bold text-white">
            Registration
          </h1>
        </header>

        {/* White Registration Form Sheet */}
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: SMOOTH_EASE }}
          className="flex-1 lg:flex-none bg-surface-white text-on-surface-white rounded-t-3xl lg:rounded-3xl px-5 sm:px-7 pt-6 pb-8 flex flex-col gap-5 shadow-2xl"
        >
          {/* Selected Event Summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, delay: 0.06, ease: SMOOTH_EASE }}
            className="rounded-2xl bg-light-background border border-border-light p-3.5 flex items-center gap-3.5"
          >
            <SafeImage
              src={event.heroImage ?? event.image}
              alt={event.title}
              objectPosition={event.imagePosition}
              className="w-16 h-16 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
              <h2 className="font-title text-base font-bold text-on-light-background truncate">
                {event.title}
              </h2>
              <p className="text-xs text-muted-text-light tabular-nums">{event.dateFull}</p>
            </div>
          </motion.div>

          <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <h3 className="font-title text-base font-bold text-on-surface-white">
                Participant Details
              </h3>

              {/* Individual / Team Toggle with shared layoutId indicator */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-light-background border border-border-light relative">
                {(['individual', 'team'] as const).map((type) => {
                  const active = entryType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEntryType(type)}
                      className={`relative z-10 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'text-muted-text-light hover:text-on-light-background'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="registration-entry-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-accent-red -z-10 shadow-sm"
                        />
                      )}
                      {type === 'individual' ? 'Individual' : 'Team'}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {entryType === 'individual' ? (
                  <motion.div
                    key="individual"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                    className="flex flex-col gap-3.5"
                  >
                    <label className="relative block">
                      <span className="sr-only">Full Name</span>
                      <User
                        className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy transition-shadow"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">College Name</span>
                      <Building2
                        className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        required
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="College Name"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy transition-shadow"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">Gmail ID</span>
                      <Mail
                        className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="yourname@gmail.com"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy transition-shadow"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">Phone Number</span>
                      <Phone
                        className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy transition-shadow"
                      />
                    </label>
                  </motion.div>
                ) : (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                    className="flex flex-col gap-3.5"
                  >
                    {/* Team Count Stepper */}
                    <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-light-background border border-border-light">
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-muted-text-light" aria-hidden="true" />
                        <span className="text-sm text-on-light-background">
                          Number of Team Members
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.88 }}
                          onClick={() => setTeamCount((c) => Math.max(2, c - 1))}
                          aria-label="Decrease team members"
                          className="w-8 h-8 rounded-full bg-surface-white border border-border-light text-on-surface-white inline-flex items-center justify-center hover:bg-primary-navy hover:text-white transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </motion.button>
                        <motion.span
                          key={teamCount}
                          initial={{ scale: 1.25, opacity: 0.6 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                          className="w-7 text-center text-sm font-bold text-on-light-background tabular-nums"
                        >
                          {teamCount}
                        </motion.span>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.88 }}
                          onClick={() => setTeamCount((c) => Math.min(20, c + 1))}
                          aria-label="Increase team members"
                          className="w-8 h-8 rounded-full bg-surface-white border border-border-light text-on-surface-white inline-flex items-center justify-center hover:bg-primary-navy hover:text-white transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </motion.button>
                      </div>
                    </div>

                    <label className="relative block">
                      <span className="sr-only">Name of Participants</span>
                      <BadgeInfo
                        className="w-5 h-5 text-muted-text-light absolute left-3.5 top-3.5"
                        aria-hidden="true"
                      />
                      <textarea
                        rows={2}
                        required
                        value={teamMembers}
                        onChange={(e) => setTeamMembers(e.target.value)}
                        placeholder="Name of Participants (comma separated)"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy resize-none transition-shadow"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">Phone Numbers</span>
                      <Phone
                        className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="tel"
                        required
                        value={teamPhones}
                        onChange={(e) => setTeamPhones(e.target.value)}
                        placeholder="Phone Numbers (Primary & Alternate)"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy transition-shadow"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">College Name</span>
                      <Building2
                        className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        required
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="College Name"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy transition-shadow"
                      />
                    </label>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animated Rules Agreement Checkbox */}
              <div className="flex flex-col gap-1.5 pt-1">
                <label className="flex items-center gap-3 cursor-pointer min-h-[44px] select-none rounded-xl px-2.5 -mx-2.5 hover:bg-light-background transition-colors">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="sr-only peer"
                  />
                  <motion.span
                    animate={{
                      scale: agreed ? [0.85, 1.15, 1] : 1,
                      backgroundColor: agreed ? '#CB2124' : '#FFFFFF',
                      borderColor: agreed ? '#CB2124' : '#B8C2D1',
                    }}
                    transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                    className="w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-navy peer-focus-visible:ring-offset-2"
                    aria-hidden="true"
                  >
                    <AnimatePresence>
                      {agreed && (
                        <motion.span
                          initial={{ scale: 0, rotate: -20 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0 }}
                          transition={{ type: 'spring', stiffness: 600, damping: 22 }}
                          className="flex items-center justify-center"
                        >
                          <Check className="w-3.5 h-3.5 text-white" strokeWidth={3.2} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.span>
                  <span
                    className={`text-sm transition-colors ${
                      agreed ? 'text-on-surface-white font-medium' : 'text-muted-text-light'
                    }`}
                  >
                    I agree to the event rules &amp; guidelines
                  </span>
                </label>

                <AnimatePresence initial={false}>
                  {!agreed && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="text-xs text-muted-text-light pl-8"
                    >
                      Tick the box above to enable Submit Registration.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={!agreed || submitting}
              animate={{
                scale: agreed ? 1 : 0.99,
                opacity: agreed ? (submitting ? 0.8 : 1) : 0.45,
              }}
              whileHover={agreed && !submitting ? { scale: 1.015 } : undefined}
              whileTap={agreed && !submitting ? { scale: 0.97 } : undefined}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className={`w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full text-[15px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy ${
                agreed
                  ? 'bg-accent-red text-white shadow-lg shadow-accent-red/25 cursor-pointer hover:brightness-105'
                  : 'bg-border-light text-muted-text-light cursor-not-allowed shadow-none'
              }`}
            >
              {submitting ? 'Submitting…' : 'Submit Registration'}
            </motion.button>
          </form>
        </motion.main>
      </div>
    </AppShell>
  );
};
