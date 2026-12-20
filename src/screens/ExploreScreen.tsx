import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, EntryBadge, EventCategory, EXPLORE_EVENTS } from '../data/festivalData';
import { AppShell } from '../components/AppShell';
import { SafeImage } from '../components/SafeImage';

type CategoryFilter = 'all' | EventCategory;
type FormatFilter = 'all' | EntryBadge;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const FILTER_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All Events' },
  { id: 'dance', label: 'Dance' },
  { id: 'music', label: 'Music' },
  { id: 'theatre', label: 'Theatre' },
  { id: 'arts', label: 'Fine Arts' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'photography', label: 'Photography' },
];

const FORMAT_FILTERS: Array<{ id: FormatFilter; label: string }> = [
  { id: 'all', label: 'All Formats' },
  { id: 'Solo', label: 'Solo' },
  { id: 'Team', label: 'Team' },
  { id: 'Band', label: 'Band' },
];

export const ExploreScreen: React.FC = () => {
  const { navigate, route } = useApp();
  const initialCat = (route.filterCategory as CategoryFilter) || 'all';
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>(initialCat);
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const listRef = useRef<HTMLElement>(null);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXPLORE_EVENTS.filter((event) => {
      const matchCat = categoryFilter === 'all' || event.category === categoryFilter;
      const matchFormat = formatFilter === 'all' || event.badge === formatFilter;
      const matchQuery =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.subtitle.toLowerCase().includes(q) ||
        event.venue.toLowerCase().includes(q) ||
        event.category.toLowerCase().includes(q);
      return matchCat && matchFormat && matchQuery;
    });
  }, [categoryFilter, formatFilter, searchQuery]);

  const handleCategoryTileClick = (cat: EventCategory) => {
    setCategoryFilter(cat);
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <AppShell activeTab="explore">
      <div className="w-full max-w-6xl mx-auto px-5 lg:px-8 pt-6 lg:pt-10 pb-10 flex flex-col gap-6">
        {/* Top Header */}
        <header className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="font-headline text-2xl lg:text-4xl font-bold text-white">
              Explore Competitions
            </h1>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setShowFilters((prev) => !prev)}
              aria-expanded={showFilters}
              aria-label="Filter formats"
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer shrink-0 ${
                showFilters || formatFilter !== 'all'
                  ? 'bg-accent-red text-white'
                  : 'bg-secondary-navy text-white border border-border-navy hover:bg-primary-navy'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
            </motion.button>
          </div>

          {/* Search Bar */}
          <label className="relative block max-w-2xl">
            <span className="sr-only">Search events</span>
            <Search
              className="w-5 h-5 text-secondary-text absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events, categories, venues..."
              className="w-full pl-11 pr-10 py-3 rounded-full bg-secondary-navy border border-border-navy text-sm text-white placeholder:text-secondary-text focus:outline-none focus:ring-2 focus:ring-accent-red transition-shadow"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-secondary-text hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </label>

          {/* Animated Format Filter Bar */}
          <AnimatePresence initial={false}>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-2 flex-wrap pt-1 pb-1">
                  <span className="text-xs text-secondary-text mr-1">Format:</span>
                  {FORMAT_FILTERS.map((f) => {
                    const active = formatFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFormatFilter(f.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-primary-navy text-white border border-primary-navy'
                            : 'bg-secondary-navy text-secondary-text border border-border-navy hover:text-white'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Category Filter Chips with shared layoutId indicator */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FILTER_TABS.map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer z-10 ${
                    active ? 'text-white' : 'text-secondary-text hover:text-white'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="explore-category-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-accent-red -z-10"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-secondary-navy border border-border-navy -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Categories Grid */}
        <section className="flex flex-col gap-3.5">
          <h2 className="font-title text-xl font-bold text-white">Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {CATEGORIES.map((cat, idx) => {
              const isSelected = categoryFilter === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04, ease: SMOOTH_EASE }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleCategoryTileClick(cat.id)}
                  className={`relative aspect-square rounded-2xl bg-dark-background overflow-hidden border text-left group cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red ${
                    isSelected ? 'border-accent-red' : 'border-border-navy hover:border-primary-navy'
                  }`}
                >
                  <SafeImage
                    src={cat.image}
                    alt={`${cat.label} competitions`}
                    objectPosition={cat.imagePosition}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-dark-background/90 via-dark-background/25 to-transparent"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-3 flex flex-col gap-0.5">
                    <h3 className="font-title text-base font-bold text-white leading-tight">
                      {cat.label}
                    </h3>
                    <span className="text-xs text-secondary-text tabular-nums">
                      {cat.eventCount} events
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* All Competitions List */}
        <section ref={listRef} className="flex flex-col gap-3.5 scroll-mt-20">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-title text-xl font-bold text-white">
              {categoryFilter === 'all'
                ? 'All Competitions'
                : `${FILTER_TABS.find((t) => t.id === categoryFilter)?.label ?? ''} Competitions`}
            </h2>
            <span className="text-xs text-secondary-text tabular-nums">
              {filteredEvents.length} open
            </span>
          </div>

          {filteredEvents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl bg-secondary-navy border border-border-navy p-8 flex flex-col items-center text-center gap-3"
            >
              <p className="text-base font-semibold text-white">No matching competitions</p>
              <p className="text-sm text-secondary-text max-w-sm">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('all');
                  setFormatFilter('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-accent-red text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              <AnimatePresence mode="popLayout">
                {filteredEvents.map((event) => (
                  <motion.button
                    layout
                    key={event.id}
                    type="button"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => navigate({ name: 'event-detail', eventId: event.id })}
                    className="w-full text-left rounded-2xl bg-secondary-navy border border-border-navy p-3.5 flex items-center gap-3.5 hover:bg-primary-navy/50 hover:border-primary-navy transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red"
                  >
                    <SafeImage
                      src={event.image}
                      alt={event.title}
                      objectPosition={event.imagePosition}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <h3 className="font-title text-base font-bold text-white truncate">
                        {event.shortTitle}
                      </h3>
                      <p className="text-xs text-secondary-text tabular-nums truncate">
                        {event.dateShort}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold shrink-0 whitespace-nowrap ${
                        event.badge === 'Solo'
                          ? 'bg-accent-red text-white'
                          : 'bg-primary-navy text-white'
                      }`}
                    >
                      {event.badge}
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>
      </div>
    </AppShell>
  );
};
