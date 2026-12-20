import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Copy,
  Database,
  Download,
  ExternalLink,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EVENTS, RegistrationRecord } from '../data/festivalData';
import {
  buildRegistrationsCsv,
  OWNER_EMAIL,
  SETUP_SQL_SNIPPET,
  SUPABASE_DASHBOARD_SQL_URL,
} from '../lib/supabase';
import { AppShell } from '../components/AppShell';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const AdminScreen: React.FC = () => {
  const {
    isOwner,
    isAuthenticated,
    navigate,
    fetchAllRegistrations,
    setRegistrationStatus,
    deleteRegistrationById,
    showToast,
  } = useApp();

  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tableMissing, setTableMissing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [eventFilter, setEventFilter] = useState('all');
  const [entryFilter, setEntryFilter] = useState<'all' | 'individual' | 'team'>('all');
  const [copiedSql, setCopiedSql] = useState(false);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError(null);
    setTableMissing(false);
    const res = await fetchAllRegistrations();
    setRecords(res.records);
    setError(res.error ?? null);
    setTableMissing(Boolean(res.tableMissing));
    setLoading(false);
  }, [fetchAllRegistrations]);

  useEffect(() => {
    if (isOwner) {
      void loadRecords();
    } else {
      setLoading(false);
    }
  }, [isOwner, loadRecords]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((r) => {
      const matchEvent = eventFilter === 'all' || r.eventId === eventFilter;
      const matchEntry = entryFilter === 'all' || r.entryType === entryFilter;
      const matchQuery =
        !q ||
        r.participantName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.college.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.participationId.toLowerCase().includes(q) ||
        r.eventTitle.toLowerCase().includes(q) ||
        (r.teamMembers ?? '').toLowerCase().includes(q);
      return matchEvent && matchEntry && matchQuery;
    });
  }, [entryFilter, eventFilter, records, searchQuery]);

  const stats = useMemo(() => {
    const confirmed = records.filter((r) => r.status !== 'cancelled');
    const solo = confirmed.filter((r) => r.entryType === 'individual').length;
    const team = confirmed.filter((r) => r.entryType === 'team').length;
    const uniqueEvents = new Set(confirmed.map((r) => r.eventId)).size;
    return { total: confirmed.length, solo, team, uniqueEvents };
  }, [records]);

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SETUP_SQL_SNIPPET);
      setCopiedSql(true);
      showToast('SQL setup script copied.');
      window.setTimeout(() => setCopiedSql(false), 2500);
    } catch {
      showToast('Could not copy automatically — please select and copy the script.');
    }
  };

  const handleExportCsv = () => {
    if (filteredRecords.length === 0) {
      showToast('No registrations to export.');
      return;
    }
    const csv = buildRegistrationsCsv(filteredRecords);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `prawaah-registrations-${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredRecords.length} rows to CSV.`);
  };

  const handleToggleStatus = async (record: RegistrationRecord) => {
    const nextStatus = record.status === 'cancelled' ? 'confirmed' : 'cancelled';
    const ok = await setRegistrationStatus(record.id, nextStatus);
    if (ok) {
      setRecords((prev) =>
        prev.map((r) => (r.id === record.id ? { ...r, status: nextStatus } : r))
      );
    }
  };

  const handleDelete = async (record: RegistrationRecord) => {
    const ok = await deleteRegistrationById(record.id);
    if (ok) {
      setRecords((prev) => prev.filter((r) => r.id !== record.id));
    }
  };

  // Unauthorized guard
  if (!isAuthenticated || !isOwner) {
    return (
      <AppShell activeTab="profile">
        <div className="w-full max-w-lg mx-auto px-5 py-16 flex flex-col items-center text-center gap-5">
          <div className="w-16 h-16 rounded-full bg-secondary-navy border border-border-navy flex items-center justify-center text-accent-red">
            <Users className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="font-headline text-2xl font-bold text-white">
              Organizer Access Required
            </h1>
            <p className="text-sm text-secondary-text leading-relaxed">
              Sign in with the owner Gmail account ({OWNER_EMAIL}) to view and manage all
              event registrations from Supabase.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ name: 'login' })}
            className="px-6 py-3 rounded-full bg-accent-red text-white text-sm font-semibold hover:brightness-105 transition-all cursor-pointer"
          >
            Go to Log In
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell activeTab="profile">
      <div className="w-full max-w-6xl mx-auto px-5 lg:px-8 pt-6 lg:pt-10 pb-16 flex flex-col gap-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate({ name: 'profile' })}
              aria-label="Back to Profile"
              className="w-10 h-10 rounded-full bg-secondary-navy border border-border-navy text-white flex items-center justify-center hover:bg-primary-navy transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <h1 className="font-headline text-2xl lg:text-3xl font-bold text-white">
                Organizer Dashboard
              </h1>
              <p className="text-xs text-secondary-text">
                Connected to Supabase · {OWNER_EMAIL}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => void loadRecords()}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-navy border border-border-navy text-sm font-semibold text-white hover:bg-primary-navy transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-red text-white text-sm font-semibold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </motion.button>
          </div>
        </header>

        {/* One-time SQL Setup Guide if tables aren't created yet */}
        {tableMissing && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-secondary-navy border border-border-navy p-5 flex flex-col gap-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-red/15 text-accent-red flex items-center justify-center shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-base font-bold text-white">
                  Supabase Table &amp; Permission Setup
                </h2>
                <p className="text-sm text-secondary-text leading-relaxed">
                  Your Supabase project is connected, and needs the{' '}
                  <span className="text-white font-medium">profiles</span> and{' '}
                  <span className="text-white font-medium">registrations</span> tables and{' '}
                  <span className="text-white font-medium">GRANT</span> permissions enabled.
                  Copy the SQL below, open your Supabase SQL Editor, paste it, and click{' '}
                  <span className="text-white font-medium">Run</span>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={() => void handleCopySql()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-red text-white text-xs font-semibold hover:brightness-105 transition-all cursor-pointer"
              >
                {copiedSql ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSql ? 'Copied SQL' : 'Copy SQL Setup Script'}</span>
              </button>
              <a
                href={SUPABASE_DASHBOARD_SQL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark-background border border-border-navy text-xs font-semibold text-white hover:bg-primary-navy transition-colors"
              >
                <span>Open SQL Editor</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <pre className="rounded-xl bg-dark-background border border-border-navy p-4 text-[11px] text-secondary-text overflow-x-auto max-h-60 leading-relaxed">
              {SETUP_SQL_SNIPPET}
            </pre>
          </motion.section>
        )}

        {/* KPI Summary Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 tabular-nums">
          {[
            { label: 'Active Registrations', value: stats.total },
            { label: 'Individual Entries', value: stats.solo },
            { label: 'Team Entries', value: stats.team },
            { label: 'Competitions Active', value: stats.uniqueEvents },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: SMOOTH_EASE }}
              className="rounded-2xl bg-secondary-navy border border-border-navy p-4 flex flex-col gap-1"
            >
              <span className="text-2xl lg:text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-xs text-secondary-text">{stat.label}</span>
            </motion.div>
          ))}
        </section>

        {/* Search & Filters */}
        <section className="flex flex-col md:flex-row gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Search registrations</span>
            <Search className="w-4 h-4 text-secondary-text absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, Gmail, phone, college, pass ID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-secondary-navy border border-border-navy text-sm text-white placeholder:text-secondary-text focus:outline-none focus:ring-2 focus:ring-accent-red"
            />
          </label>

          <select
            aria-label="Filter by competition"
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            className="px-4 py-2.5 rounded-full bg-secondary-navy border border-border-navy text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-red cursor-pointer"
          >
            <option value="all">All Competitions</option>
            {Object.values(EVENTS).map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.shortTitle}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by entry type"
            value={entryFilter}
            onChange={(e) => setEntryFilter(e.target.value as 'all' | 'individual' | 'team')}
            className="px-4 py-2.5 rounded-full bg-secondary-navy border border-border-navy text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-red cursor-pointer"
          >
            <option value="all">All Entry Types</option>
            <option value="individual">Individual</option>
            <option value="team">Team</option>
          </select>
        </section>

        {/* Records List */}
        {error && !tableMissing && (
          <div className="rounded-2xl bg-accent-red/15 border border-accent-red/30 px-4 py-3 text-sm text-white">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl bg-secondary-navy border border-border-navy p-12 text-center text-sm text-secondary-text">
            Loading registrations from Supabase…
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="rounded-2xl bg-secondary-navy border border-border-navy p-12 text-center flex flex-col items-center gap-2">
            <p className="text-base font-semibold text-white">No registrations found</p>
            <p className="text-xs text-secondary-text max-w-sm">
              {tableMissing
                ? 'Run the SQL setup script above first, then new student registrations will appear here live.'
                : 'Registrations submitted by participants will appear here automatically.'}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredRecords.map((r) => {
              const isCancelled = r.status === 'cancelled';
              return (
                <article
                  key={r.id}
                  className={`rounded-2xl bg-surface-white text-on-surface-white border border-border-light p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 ${
                    isCancelled ? 'opacity-65' : ''
                  }`}
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-title text-base font-bold text-on-surface-white">
                        {r.participantName}
                      </h2>
                      <span className="text-xs text-muted-text-light tabular-nums">
                        {r.participationId}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isCancelled ? 'text-accent-red' : 'text-on-success-tint'
                        }`}
                      >
                        · {isCancelled ? 'Cancelled' : 'Confirmed'}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-primary-navy">
                      {r.eventTitle} · {r.entryType === 'team' ? `Team (${r.teamCount ?? 1})` : 'Individual'}
                    </p>

                    <p className="text-xs text-muted-text-light">
                      {r.email} · {r.phone} · {r.college}
                    </p>

                    {r.teamMembers && (
                      <p className="text-xs text-muted-text-light pt-0.5">
                        Members: {r.teamMembers}
                      </p>
                    )}

                    <p className="text-[11px] text-muted-text-light tabular-nums pt-0.5">
                      Submitted {new Date(r.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleToggleStatus(r)}
                      className="px-3.5 py-2 rounded-full bg-light-background border border-border-light text-xs font-semibold text-on-light-background hover:bg-primary-navy hover:text-white hover:border-primary-navy transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isCancelled ? 'Restore' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(r)}
                      aria-label={`Delete registration for ${r.participantName}`}
                      className="w-9 h-9 rounded-full bg-light-background border border-border-light text-muted-text-light hover:bg-accent-red hover:text-white hover:border-accent-red inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
};
