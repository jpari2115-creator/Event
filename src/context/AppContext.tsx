import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  AudioUpload,
  FestivalAnnouncement,
  INITIAL_ANNOUNCEMENTS,
  RegistrationRecord,
  UserProfile,
} from '../data/festivalData';
import {
  DbRegistrationRow,
  fetchProfileFromDb,
  generatePassId,
  isOwnerEmail,
  isPermissionDeniedError,
  isSupabaseConfigured,
  isTableMissingError,
  mapRowToRegistration,
  supabase,
  upsertProfileInDb,
} from '../lib/supabase';

export type RouteName =
  | 'splash'
  | 'welcome'
  | 'login'
  | 'home'
  | 'explore'
  | 'event-detail'
  | 'register'
  | 'registration-success'
  | 'my-events'
  | 'schedule'
  | 'profile'
  | 'admin';

export interface RouteState {
  name: RouteName;
  eventId?: string;
  filterCategory?: string;
  loggedOutBanner?: boolean;
  lastParticipationId?: string;
}

interface ToastState {
  id: number;
  message: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  needsEmailConfirmation?: boolean;
}

interface AppContextValue {
  route: RouteState;
  navigate: (next: RouteState) => void;
  goBack: () => void;
  registrations: RegistrationRecord[];
  addRegistration: (
    reg: Omit<RegistrationRecord, 'id' | 'participationId' | 'createdAt' | 'status'>
  ) => Promise<RegistrationRecord>;
  removeRegistration: (eventId: string) => Promise<void>;
  isRegistered: (eventId: string) => boolean;
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  authUser: User | null;
  authLoading: boolean;
  isAuthenticated: boolean;
  isOwner: boolean;
  dbReady: boolean | null;
  signInWithGmail: (email: string, password: string) => Promise<AuthResult>;
  signUpWithGmail: (name: string, email: string, password: string) => Promise<AuthResult>;
  sendPasswordReset: (email: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  fetchAllRegistrations: () => Promise<{ records: RegistrationRecord[]; error?: string; tableMissing?: boolean }>;
  setRegistrationStatus: (id: string, status: 'confirmed' | 'cancelled') => Promise<boolean>;
  deleteRegistrationById: (id: string) => Promise<boolean>;
  announcements: FestivalAnnouncement[];
  unreadCount: number;
  markAllAnnouncementsRead: () => void;
  audioUpload: AudioUpload | null;
  setAudioUpload: (upload: AudioUpload | null) => void;
  toast: ToastState | null;
  showToast: (message: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean) => void;
  isPassModalOpen: boolean;
  setIsPassModalOpen: (open: boolean) => void;
}

const LEGACY_STORAGE_KEYS = [
  'malhaar_registrations_v1',
  'malhaar_profile_v1',
  'malhaar_audio_upload_v1',
];

const ANNOUNCEMENTS_STORAGE_KEY = 'malhaar_announcements_v1';

const GUEST_PROFILE: UserProfile = {
  name: 'Guest Participant',
  college: '',
  course: '',
  email: '',
  phone: '',
  passId: 'MH2025-GUEST',
};

function createFreshProfile(opts: { name?: string; email?: string; passId?: string }): UserProfile {
  const email = (opts.email ?? '').trim().toLowerCase();
  return {
    name: opts.name?.trim() || (email ? email.split('@')[0] : 'Participant'),
    college: '',
    course: '',
    email,
    phone: '',
    passId: opts.passId || generatePassId(),
  };
}

function getUserStorageKey(
  scopeKey: string,
  field: 'registrations' | 'profile' | 'audioUpload'
): string {
  return `malhaar_user_${encodeURIComponent(scopeKey)}_${field}_v2`;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // ignore storage quota errors
  }
}

function clearLegacySharedCache(): void {
  try {
    for (const key of LEGACY_STORAGE_KEYS) {
      localStorage.removeItem(key);
    }
  } catch {
    // ignore
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>({ name: 'welcome' });
  const [, setHistory] = useState<RouteState[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [profile, setProfile] = useState<UserProfile>(GUEST_PROFILE);
  const [announcements, setAnnouncements] = useState<FestivalAnnouncement[]>(() =>
    readJson(ANNOUNCEMENTS_STORAGE_KEY, INITIAL_ANNOUNCEMENTS)
  );
  const [audioUpload, setAudioUploadState] = useState<AudioUpload | null>(null);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [dbReady, setDbReady] = useState<boolean | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);

  // Tracks which account currently owns in-memory state so async fetches never bleed across users
  const activeScopeKeyRef = useRef<string | null>(null);
  const localOnlyEmailRef = useRef<string | null>(null);
  const syncGenRef = useRef(0);

  const isAuthenticated = Boolean(authUser || localOnlyEmailRef.current);
  const isOwner = isOwnerEmail(authUser?.email ?? localOnlyEmailRef.current);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 3200);
  }, []);

  const resetToGuestState = useCallback(() => {
    syncGenRef.current += 1;
    activeScopeKeyRef.current = null;
    localOnlyEmailRef.current = null;
    setAuthUser(null);
    setRegistrations([]);
    setProfile(GUEST_PROFILE);
    setAudioUploadState(null);
  }, []);

  const applyUserLocalBucket = useCallback(
    (scopeKey: string, fallback: { name?: string; email?: string; passId?: string }) => {
      activeScopeKeyRef.current = scopeKey;
      const savedProfile = readJson<UserProfile | null>(
        getUserStorageKey(scopeKey, 'profile'),
        null
      );
      const savedRegistrations = readJson<RegistrationRecord[]>(
        getUserStorageKey(scopeKey, 'registrations'),
        []
      );
      const savedAudio = readJson<AudioUpload | null>(
        getUserStorageKey(scopeKey, 'audioUpload'),
        null
      );

      const resolvedProfile: UserProfile = savedProfile
        ? {
            ...createFreshProfile(fallback),
            ...savedProfile,
            email: (fallback.email ?? savedProfile.email).trim().toLowerCase(),
          }
        : createFreshProfile(fallback);

      setProfile(resolvedProfile);
      setRegistrations(Array.isArray(savedRegistrations) ? savedRegistrations : []);
      setAudioUploadState(savedAudio);

      return { resolvedProfile, savedRegistrations: Array.isArray(savedRegistrations) ? savedRegistrations : [] };
    },
    []
  );

  // Load signed-in user's profile & registrations strictly scoped to user.id
  const syncUserFromSupabase = useCallback(
    async (user: User) => {
      if (!supabase) return;
      const gen = ++syncGenRef.current;
      const scopeKey = user.id;
      const email = (user.email ?? '').trim().toLowerCase();
      const metaName =
        typeof user.user_metadata?.full_name === 'string' && user.user_metadata.full_name.trim()
          ? user.user_metadata.full_name.trim()
          : undefined;

      // Immediately isolate in-memory state to this user's own local bucket (empty for brand-new accounts)
      const { resolvedProfile: baseProfile, savedRegistrations } = applyUserLocalBucket(scopeKey, {
        name: metaName,
        email,
      });

      const remoteProfile = await fetchProfileFromDb(user.id);
      if (syncGenRef.current !== gen || activeScopeKeyRef.current !== scopeKey) return;

      const mergedProfile: UserProfile = {
        ...baseProfile,
        ...(remoteProfile?.name ? { name: remoteProfile.name } : {}),
        ...(remoteProfile?.college !== undefined ? { college: remoteProfile.college } : {}),
        ...(remoteProfile?.course !== undefined ? { course: remoteProfile.course } : {}),
        ...(remoteProfile?.phone !== undefined ? { phone: remoteProfile.phone } : {}),
        ...(remoteProfile?.passId ? { passId: remoteProfile.passId } : {}),
        email: email || remoteProfile?.email || baseProfile.email,
      };
      setProfile(mergedProfile);
      writeJson(getUserStorageKey(scopeKey, 'profile'), mergedProfile);

      // Ensure users who signed up before SQL grants were enabled also get a profiles row in Supabase
      if (!remoteProfile && mergedProfile.email) {
        void upsertProfileInDb(user.id, mergedProfile);
      }

      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (syncGenRef.current !== gen || activeScopeKeyRef.current !== scopeKey) return;

      if (error) {
        if (isTableMissingError(error) || isPermissionDeniedError(error)) {
          setDbReady(false);
        }
        return;
      }

      setDbReady(true);
      if (data && Array.isArray(data)) {
        let remoteRegs = (data as DbRegistrationRow[]).map(mapRowToRegistration);

        // Push any previously saved local-only registrations (id starting with "reg-") for this user
        const existingEventIds = new Set(remoteRegs.map((r) => r.eventId));
        const unsyncedLocal = savedRegistrations.filter(
          (r) => r.id.startsWith('reg-') && !existingEventIds.has(r.eventId)
        );
        if (unsyncedLocal.length > 0) {
          const uploaded: RegistrationRecord[] = [];
          for (const local of unsyncedLocal) {
            const { data: inserted, error: insertErr } = await supabase
              .from('registrations')
              .insert({
                user_id: user.id,
                event_id: local.eventId,
                event_title: local.eventTitle,
                date_label: local.dateLabel,
                venue: local.venue,
                image: local.image,
                image_position: local.imagePosition ?? null,
                entry_type: local.entryType,
                participant_name: local.participantName,
                college: local.college,
                email: local.email.toLowerCase(),
                phone: local.phone,
                team_count: local.teamCount ?? null,
                team_members: local.teamMembers ?? null,
                participation_id: local.participationId || mergedProfile.passId,
                status: local.status ?? 'confirmed',
              })
              .select('*')
              .single();
            if (!insertErr && inserted) {
              uploaded.push(mapRowToRegistration(inserted as DbRegistrationRow));
            }
          }
          if (syncGenRef.current !== gen || activeScopeKeyRef.current !== scopeKey) return;
          if (uploaded.length > 0) {
            remoteRegs = [...uploaded, ...remoteRegs];
          }
        }

        setRegistrations(remoteRegs);
        writeJson(getUserStorageKey(scopeKey, 'registrations'), remoteRegs);
      }
    },
    [applyUserLocalBucket]
  );

  // Clean up legacy un-scoped shared cache once on boot
  useEffect(() => {
    clearLegacySharedCache();
  }, []);

  // Subscribe to Supabase Auth session
  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const user = data.session?.user ?? null;
      setAuthUser(user);
      setAuthLoading(false);
      if (user) {
        void syncUserFromSupabase(user);
      } else {
        resetToGuestState();
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      setAuthUser(user);
      setAuthLoading(false);
      if (user) {
        void syncUserFromSupabase(user);
      } else {
        resetToGuestState();
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [resetToGuestState, syncUserFromSupabase]);

  // Persist shared announcements only (user data is written explicitly under per-user keys)
  useEffect(() => {
    writeJson(ANNOUNCEMENTS_STORAGE_KEY, announcements);
  }, [announcements]);

  const navigate = useCallback(
    (next: RouteState) => {
      setIsMenuOpen(false);
      setHistory((prev) => [...prev.slice(-12), route]);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [route]
  );

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setRoute({ name: 'home' });
        return [];
      }
      const next = prev[prev.length - 1];
      setRoute(next);
      return prev.slice(0, -1);
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const signInWithGmail = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      const normalized = email.trim().toLowerCase();
      if (!supabase) {
        const scopeKey = `local:${normalized}`;
        localOnlyEmailRef.current = normalized;
        applyUserLocalBucket(scopeKey, { email: normalized });
        setRoute({ name: 'home' });
        showToast('Signed in locally.');
        return { ok: true };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalized,
        password,
      });

      if (error) {
        return { ok: false, error: error.message };
      }

      if (data.user) {
        setAuthUser(data.user);
        await syncUserFromSupabase(data.user);
      }
      setRoute({ name: 'home' });
      window.scrollTo({ top: 0, behavior: 'auto' });
      showToast('Welcome back to Prawaah.');
      return { ok: true };
    },
    [applyUserLocalBucket, showToast, syncUserFromSupabase]
  );

  const signUpWithGmail = useCallback(
    async (name: string, email: string, password: string): Promise<AuthResult> => {
      const normalized = email.trim().toLowerCase();
      const trimmedName = name.trim();
      const passId = generatePassId();

      if (!supabase) {
        const scopeKey = `local:${normalized}`;
        const existingProfile = readJson<UserProfile | null>(
          getUserStorageKey(scopeKey, 'profile'),
          null
        );
        if (existingProfile) {
          return { ok: false, error: 'An account with this Gmail ID already exists. Please log in.' };
        }
        const freshProfile = createFreshProfile({ name: trimmedName, email: normalized, passId });
        localOnlyEmailRef.current = normalized;
        activeScopeKeyRef.current = scopeKey;
        writeJson(getUserStorageKey(scopeKey, 'profile'), freshProfile);
        writeJson(getUserStorageKey(scopeKey, 'registrations'), []);
        writeJson(getUserStorageKey(scopeKey, 'audioUpload'), null);
        setProfile(freshProfile);
        setRegistrations([]);
        setAudioUploadState(null);
        setRoute({ name: 'home' });
        showToast('Account created.');
        return { ok: true };
      }

      const { data, error } = await supabase.auth.signUp({
        email: normalized,
        password,
        options: {
          data: { full_name: trimmedName },
        },
      });

      if (error) {
        return { ok: false, error: error.message };
      }

      if (data.user && data.session) {
        syncGenRef.current += 1;
        const scopeKey = data.user.id;
        const freshProfile = createFreshProfile({ name: trimmedName, email: normalized, passId });
        activeScopeKeyRef.current = scopeKey;
        // Brand-new account always starts with zero registrations and clean profile
        writeJson(getUserStorageKey(scopeKey, 'profile'), freshProfile);
        writeJson(getUserStorageKey(scopeKey, 'registrations'), []);
        writeJson(getUserStorageKey(scopeKey, 'audioUpload'), null);
        setProfile(freshProfile);
        setRegistrations([]);
        setAudioUploadState(null);
        setAuthUser(data.user);
        await upsertProfileInDb(data.user.id, freshProfile);
        setRoute({ name: 'home' });
        window.scrollTo({ top: 0, behavior: 'auto' });
        showToast('Account created and signed in!');
        return { ok: true };
      }

      return {
        ok: true,
        needsEmailConfirmation: true,
      };
    },
    [showToast]
  );

  const sendPasswordReset = useCallback(async (email: string): Promise<AuthResult> => {
    const normalized = email.trim().toLowerCase();
    if (!supabase) {
      return { ok: true };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(normalized, {
      redirectTo: window.location.origin,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  }, []);

  const logout = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    // Reset in-memory state while keeping each user's cached bucket intact for re-login
    resetToGuestState();
    setIsMenuOpen(false);
    setRoute({ name: 'login', loggedOutBanner: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [resetToGuestState]);

  const addRegistration = useCallback(
    async (
      reg: Omit<RegistrationRecord, 'id' | 'participationId' | 'createdAt' | 'status'>
    ): Promise<RegistrationRecord> => {
      const existing = registrations.find(
        (r) => r.eventId === reg.eventId && r.status !== 'cancelled'
      );
      if (existing) return existing;

      const scopeKey = activeScopeKeyRef.current;
      const localRecord: RegistrationRecord = {
        ...reg,
        id: `reg-${reg.eventId}-${Date.now()}`,
        participationId: profile.passId,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      if (supabase && authUser) {
        const { data, error } = await supabase
          .from('registrations')
          .insert({
            user_id: authUser.id,
            event_id: reg.eventId,
            event_title: reg.eventTitle,
            date_label: reg.dateLabel,
            venue: reg.venue,
            image: reg.image,
            image_position: reg.imagePosition ?? null,
            entry_type: reg.entryType,
            participant_name: reg.participantName,
            college: reg.college,
            email: reg.email.toLowerCase(),
            phone: reg.phone,
            team_count: reg.teamCount ?? null,
            team_members: reg.teamMembers ?? null,
            participation_id: profile.passId,
            status: 'confirmed',
          })
          .select('*')
          .single();

        if (!error && data) {
          setDbReady(true);
          const synced = mapRowToRegistration(data as DbRegistrationRow);
          setRegistrations((prev) => {
            const next = [synced, ...prev];
            if (scopeKey) {
              writeJson(getUserStorageKey(scopeKey, 'registrations'), next);
            }
            return next;
          });
          return synced;
        }

        if (isTableMissingError(error) || isPermissionDeniedError(error)) {
          setDbReady(false);
          showToast(
            isPermissionDeniedError(error)
              ? 'Supabase permissions needed — run the GRANT SQL query in Supabase.'
              : 'Saved to your account — run SQL setup in Supabase to sync.'
          );
        } else if (error) {
          showToast(`Saved locally — Supabase error: ${error.message}`);
        }
      } else if (supabase && !authUser) {
        showToast('Log in with Gmail to save registrations to Supabase.');
      }

      setRegistrations((prev) => {
        const next = [localRecord, ...prev];
        if (scopeKey) {
          writeJson(getUserStorageKey(scopeKey, 'registrations'), next);
        }
        return next;
      });
      return localRecord;
    },
    [authUser, profile.passId, registrations, showToast]
  );

  const removeRegistration = useCallback(
    async (eventId: string) => {
      const scopeKey = activeScopeKeyRef.current;
      const target = registrations.find((r) => r.eventId === eventId);
      setRegistrations((prev) => {
        const next = prev.filter((r) => r.eventId !== eventId);
        if (scopeKey) {
          writeJson(getUserStorageKey(scopeKey, 'registrations'), next);
        }
        return next;
      });

      if (supabase && authUser && target && !target.id.startsWith('reg-')) {
        await supabase
          .from('registrations')
          .delete()
          .eq('id', target.id)
          .eq('user_id', authUser.id);
      }

      showToast('Registration cancelled.');
    },
    [authUser, registrations, showToast]
  );

  const isRegistered = useCallback(
    (eventId: string) =>
      registrations.some((r) => r.eventId === eventId && r.status !== 'cancelled'),
    [registrations]
  );

  const updateProfile = useCallback(
    async (patch: Partial<UserProfile>) => {
      const scopeKey = activeScopeKeyRef.current;
      const nextProfile: UserProfile = { ...profile, ...patch };
      setProfile(nextProfile);
      if (scopeKey) {
        writeJson(getUserStorageKey(scopeKey, 'profile'), nextProfile);
      }
      if (supabase && authUser) {
        const { error } = await upsertProfileInDb(authUser.id, nextProfile);
        if (error && (isTableMissingError(error) || isPermissionDeniedError(error))) {
          setDbReady(false);
          showToast('Profile saved locally — run the SQL GRANT query in Supabase.');
          return;
        }
      }
      showToast('Profile updated.');
    },
    [authUser, profile, showToast]
  );

  // Owner-only dashboard actions (additionally protected by Supabase RLS)
  const fetchAllRegistrations = useCallback(async () => {
    if (!supabase) {
      return { records: registrations, error: 'Supabase is not configured.' };
    }
    if (!isOwner) {
      return { records: [], error: 'Organizer access requires signing in as the app owner.' };
    }

    const { data, error } = await supabase
      .from('registrations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      if (isTableMissingError(error)) {
        setDbReady(false);
        return { records: [], tableMissing: true, error: 'Database tables have not been created yet.' };
      }
      if (isPermissionDeniedError(error)) {
        setDbReady(false);
        return {
          records: [],
          tableMissing: true,
          error: 'Supabase table permissions are missing. Run the SQL GRANT script below.',
        };
      }
      return { records: [], error: error.message };
    }

    setDbReady(true);
    return { records: (data as DbRegistrationRow[]).map(mapRowToRegistration) };
  }, [isOwner, registrations]);

  const setRegistrationStatus = useCallback(
    async (id: string, status: 'confirmed' | 'cancelled'): Promise<boolean> => {
      if (!supabase || !isOwner) return false;
      const { error } = await supabase
        .from('registrations')
        .update({ status })
        .eq('id', id);
      if (error) {
        showToast(error.message);
        return false;
      }
      const scopeKey = activeScopeKeyRef.current;
      setRegistrations((prev) => {
        const next = prev.map((r) => (r.id === id ? { ...r, status } : r));
        if (scopeKey) {
          writeJson(getUserStorageKey(scopeKey, 'registrations'), next);
        }
        return next;
      });
      showToast(status === 'cancelled' ? 'Registration cancelled.' : 'Registration restored.');
      return true;
    },
    [isOwner, showToast]
  );

  const deleteRegistrationById = useCallback(
    async (id: string): Promise<boolean> => {
      if (!supabase || !isOwner) return false;
      const { error } = await supabase.from('registrations').delete().eq('id', id);
      if (error) {
        showToast(error.message);
        return false;
      }
      const scopeKey = activeScopeKeyRef.current;
      setRegistrations((prev) => {
        const next = prev.filter((r) => r.id !== id);
        if (scopeKey) {
          writeJson(getUserStorageKey(scopeKey, 'registrations'), next);
        }
        return next;
      });
      showToast('Registration deleted.');
      return true;
    },
    [isOwner, showToast]
  );

  const markAllAnnouncementsRead = useCallback(() => {
    setAnnouncements((prev) => prev.map((a) => ({ ...a, read: true })));
  }, []);

  const setAudioUpload = useCallback((upload: AudioUpload | null) => {
    setAudioUploadState(upload);
    const scopeKey = activeScopeKeyRef.current;
    if (scopeKey) {
      writeJson(getUserStorageKey(scopeKey, 'audioUpload'), upload);
    }
  }, []);

  const unreadCount = announcements.filter((a) => !a.read).length;

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        goBack,
        registrations,
        addRegistration,
        removeRegistration,
        isRegistered,
        profile,
        updateProfile,
        authUser,
        authLoading,
        isAuthenticated,
        isOwner,
        dbReady,
        signInWithGmail,
        signUpWithGmail,
        sendPasswordReset,
        logout,
        fetchAllRegistrations,
        setRegistrationStatus,
        deleteRegistrationById,
        announcements,
        unreadCount,
        markAllAnnouncementsRead,
        audioUpload,
        setAudioUpload,
        toast,
        showToast,
        isMenuOpen,
        setIsMenuOpen,
        isNotificationsOpen,
        setIsNotificationsOpen,
        isPassModalOpen,
        setIsPassModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
