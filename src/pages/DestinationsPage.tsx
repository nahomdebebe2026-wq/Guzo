import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Map as MapIcon,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ALL_CATEGORIES, DESTINATIONS, getLocalizedDestField } from '../data/destinations';
import { FEATURED_COLLECTIONS } from '../data/collections';
import {
  BudgetTier,
  DestinationFilters,
  TravelCategory,
  TravelStyle,
} from '../types/travel';
import { useGuzo } from '../hooks/useGuzoStore';
import { translateBudget, translateCategory, translateStyle } from '../i18n/translations';
import { DestinationCard } from '../components/ui/DestinationCard';
import { DestinationCardSkeleton } from '../components/ui/Skeletons';
import { DestinationMap } from '../features/map/DestinationMap';

const PAGE_SIZE = 9;

const BUDGET_TIERS: BudgetTier[] = ['Value', 'Moderate', 'Comfort', 'Luxury'];
const TRAVEL_STYLES: TravelStyle[] = [
  'Slow Travel',
  'Expedition',
  'Cultural Immersion',
  'Scenic & Wellness',
  'Family Friendly',
];

export function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { language, t, recentSearches, recordSearchQuery } = useGuzo();

  const initialCategory = (searchParams.get('category') as TravelCategory | null) || 'All';
  const initialQuery = searchParams.get('q') || '';
  const initialStyle = (searchParams.get('style') as TravelStyle | null) || 'All';
  const initialNeighborhood = searchParams.get('neighborhood') || 'All';
  const initialCollection = searchParams.get('collection') || '';
  const initialView = (searchParams.get('view') as 'grid' | 'list' | 'map' | null) || 'grid';

  const [filters, setFilters] = useState<DestinationFilters>({
    query: initialQuery,
    region: 'All',
    neighborhood: initialNeighborhood,
    category: ALL_CATEGORIES.includes(initialCategory as TravelCategory) ? initialCategory : 'All',
    budget: 'All',
    style: TRAVEL_STYLES.includes(initialStyle as TravelStyle) ? initialStyle : 'All',
    sortBy: 'featured',
  });
  const [collectionFilter, setCollectionFilter] = useState<string>(initialCollection);
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>(initialView);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [selectedMapId, setSelectedMapId] = useState<string | null>(null);
  const [isFiltering, setIsFiltering] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const regions = useMemo(() => {
    const map = new Map<string, string>();
    DESTINATIONS.forEach((d) => {
      map.set(d.region, language === 'am' ? d.regionAm : d.region);
    });
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [language]);

  const neighborhoodOptions = useMemo(() => {
    const map = new Map<string, { label: string; city: string }>();
    DESTINATIONS.forEach((d) => {
      if (filters.region !== 'All' && d.region !== filters.region) return;
      const cityLabel = getLocalizedDestField(d, language, 'name');
      d.neighborhoods.forEach((n) => {
        if (!map.has(n.name)) {
          map.set(n.name, {
            label: language === 'am' ? n.nameAm : n.name,
            city: cityLabel,
          });
        }
      });
    });
    return Array.from(map.entries()).sort((a, b) => a[1].label.localeCompare(b[1].label));
  }, [filters.region, language]);

  const triggerFilterTransition = () => {
    setIsFiltering(true);
    setCurrentPage(1);
    window.setTimeout(() => setIsFiltering(false), 140);
  };

  useEffect(() => {
    const urlView = searchParams.get('view');
    if (urlView === 'map' || urlView === 'grid' || urlView === 'list') {
      setViewMode(urlView);
    }
  }, [searchParams]);

  const activeCollection = useMemo(
    () => FEATURED_COLLECTIONS.find((c) => c.id === collectionFilter),
    [collectionFilter]
  );

  const filteredDestinations = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const list = DESTINATIONS.filter((dest) => {
      if (activeCollection && !activeCollection.destinationIds.includes(dest.id)) {
        return false;
      }
      if (q) {
        const neighborhoodsText = dest.neighborhoods
          .map((n) => `${n.name} ${n.nameAm} ${n.character} ${n.characterAm}`)
          .join(' ');
        const attractionsText = `${dest.attractions.join(' ')} ${dest.attractionsAm.join(' ')}`;
        const hay = `${dest.name} ${dest.nameAm} ${dest.region} ${dest.regionAm} ${dest.tagline} ${dest.taglineAm} ${neighborhoodsText} ${attractionsText} ${dest.categories.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.region !== 'All' && dest.region !== filters.region) return false;
      if (
        filters.neighborhood !== 'All' &&
        !dest.neighborhoods.some((n) => n.name === filters.neighborhood)
      ) {
        return false;
      }
      if (filters.category !== 'All' && !dest.categories.includes(filters.category)) return false;
      if (filters.budget !== 'All' && dest.budgetTier !== filters.budget) return false;
      if (filters.style !== 'All' && dest.travelStyle !== filters.style) return false;
      return true;
    });

    const sorted = [...list];
    if (filters.sortBy === 'duration-asc') {
      sorted.sort((a, b) => a.estimatedDays - b.estimatedDays);
    } else if (filters.sortBy === 'duration-desc') {
      sorted.sort((a, b) => b.estimatedDays - a.estimatedDays);
    } else if (filters.sortBy === 'name-asc') {
      sorted.sort((a, b) =>
        getLocalizedDestField(a, language, 'name').localeCompare(
          getLocalizedDestField(b, language, 'name')
        )
      );
    }
    return sorted;
  }, [filters, activeCollection, language]);

  const totalPages = Math.max(1, Math.ceil(filteredDestinations.length / PAGE_SIZE));
  const paginatedDestinations = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredDestinations.slice(start, start + PAGE_SIZE);
  }, [filteredDestinations, currentPage]);

  useEffect(() => {
    if (filteredDestinations.length > 0) {
      if (!selectedMapId || !filteredDestinations.some((d) => d.id === selectedMapId)) {
        setSelectedMapId(filteredDestinations[0].id);
      }
    } else {
      setSelectedMapId(null);
    }
  }, [filteredDestinations, selectedMapId]);

  const hasActiveFilters =
    filters.query !== '' ||
    filters.region !== 'All' ||
    filters.neighborhood !== 'All' ||
    filters.category !== 'All' ||
    filters.budget !== 'All' ||
    filters.style !== 'All' ||
    collectionFilter !== '';

  const clearAllFilters = () => {
    setFilters({
      query: '',
      region: 'All',
      neighborhood: 'All',
      category: 'All',
      budget: 'All',
      style: 'All',
      sortBy: 'featured',
    });
    setCollectionFilter('');
    setSearchParams({});
    triggerFilterTransition();
  };

  const quickSuggestions = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    if (!q) return [];
    return DESTINATIONS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.nameAm.toLowerCase().includes(q) ||
        d.neighborhoods.some(
          (n) => n.name.toLowerCase().includes(q) || n.nameAm.toLowerCase().includes(q)
        )
    ).slice(0, 5);
  }, [filters.query]);

  const renderFilterControls = () => (
    <div className="space-y-6">
      <div>
        <label htmlFor="filter-region" className="block text-xs font-semibold mb-2">
          {t.discovery.region}
        </label>
        <select
          id="filter-region"
          value={filters.region}
          onChange={(e) => {
            setFilters((f) => ({ ...f, region: e.target.value, neighborhood: 'All' }));
            triggerFilterTransition();
          }}
          className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
        >
          <option value="All">{t.discovery.allRegions}</option>
          {regions.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-neighborhood" className="block text-xs font-semibold mb-2">
          {t.discovery.neighborhood}
        </label>
        <select
          id="filter-neighborhood"
          value={filters.neighborhood}
          onChange={(e) => {
            setFilters((f) => ({ ...f, neighborhood: e.target.value }));
            triggerFilterTransition();
          }}
          className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
        >
          <option value="All">{t.discovery.allNeighborhoods}</option>
          {neighborhoodOptions.map(([value, info]) => (
            <option key={value} value={value}>
              {info.label} ({info.city})
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-xs font-semibold mb-2">{t.discovery.category}</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setFilters((f) => ({ ...f, category: 'All' }));
              triggerFilterTransition();
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              filters.category === 'All'
                ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
            }`}
          >
            {t.discovery.all}
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilters((f) => ({ ...f, category: cat }));
                triggerFilterTransition();
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filters.category === cat
                  ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                  : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
              }`}
            >
              {translateCategory(cat, language)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold mb-2">{t.discovery.budget}</p>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setFilters((f) => ({ ...f, budget: 'All' }));
              triggerFilterTransition();
            }}
            className={`rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
              filters.budget === 'All'
                ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
            }`}
          >
            {t.discovery.anyBudget}
          </button>
          {BUDGET_TIERS.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => {
                setFilters((f) => ({ ...f, budget: tier }));
                triggerFilterTransition();
              }}
              className={`rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                filters.budget === tier
                  ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                  : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
              }`}
            >
              {translateBudget(tier, language)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="filter-style" className="block text-xs font-semibold mb-2">
          {t.discovery.style}
        </label>
        <select
          id="filter-style"
          value={filters.style}
          onChange={(e) => {
            setFilters((f) => ({ ...f, style: e.target.value as TravelStyle | 'All' }));
            triggerFilterTransition();
          }}
          className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
        >
          <option value="All">{t.discovery.allStyles}</option>
          {TRAVEL_STYLES.map((style) => (
            <option key={style} value={style}>
              {translateStyle(style, language)}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#C25E3A]/40 px-4 py-2.5 text-xs font-medium text-[#C25E3A] hover:bg-[#C25E3A]/8 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t.discovery.clearAll}
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
        <div>
          <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
            {t.discovery.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-tight mt-1">
            {activeCollection
              ? language === 'am'
                ? activeCollection.titleAm
                : activeCollection.title
              : t.discovery.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-2xl">
            {activeCollection
              ? language === 'am'
                ? activeCollection.descriptionAm
                : activeCollection.description
              : t.discovery.subtitle}
          </p>
        </div>

        {/* Search + View Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative min-w-[260px]">
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3.5 py-2.5">
              <Search className="h-4 w-4 text-[#C25E3A] shrink-0" />
              <input
                type="search"
                value={filters.query}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
                onChange={(e) => {
                  setFilters((f) => ({ ...f, query: e.target.value }));
                  triggerFilterTransition();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filters.query.trim()) {
                    recordSearchQuery(filters.query.trim());
                    setShowSuggestions(false);
                  }
                }}
                aria-label={t.discovery.searchPlaceholder}
                placeholder={t.discovery.searchPlaceholder}
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>

            {showSuggestions && (quickSuggestions.length > 0 || recentSearches.length > 0) && (
              <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-2xl bg-[#FAF7F2] dark:bg-[#18201B] border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 shadow-xl p-2">
                {quickSuggestions.length > 0 ? (
                  quickSuggestions.map((d) => {
                    const name = getLocalizedDestField(d, language, 'name');
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onMouseDown={() => {
                          setFilters((f) => ({ ...f, query: name }));
                          recordSearchQuery(name);
                          setShowSuggestions(false);
                        }}
                        className="w-full flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-[#F1EBE1] dark:hover:bg-white/10"
                      >
                        <span className="font-medium">{name}</span>
                        <span className="text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60">
                          {getLocalizedDestField(d, language, 'region')}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <div className="flex flex-wrap gap-1.5 p-1">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onMouseDown={() => {
                          setFilters((f) => ({ ...f, query: term }));
                          setShowSuggestions(false);
                        }}
                        className="rounded-lg border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 px-2.5 py-1 text-xs hover:border-[#C25E3A]"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 rounded-2xl bg-[#F1EBE1] dark:bg-[#18201B] p-1 border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label={t.discovery.grid}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-[#26312B] text-[#1C1E1C] dark:text-[#F4EFE6] shadow-xs'
                  : 'text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              {t.discovery.grid}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label={t.discovery.list}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-[#26312B] text-[#1C1E1C] dark:text-[#F4EFE6] shadow-xs'
                  : 'text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              {t.discovery.list}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              aria-label={t.discovery.map}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'map'
                  ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                  : 'text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              {t.discovery.map}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/45 dark:bg-[#18201B] p-6 sticky top-24">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg font-medium">{t.discovery.filters}</h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-medium text-[#C25E3A] hover:underline"
              >
                {t.discovery.reset}
              </button>
            )}
          </div>
          {renderFilterControls()}
        </aside>

        <div className="lg:col-span-9 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3.5 py-2 text-xs font-medium"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#C25E3A]" />
                {t.discovery.filters}
              </button>
              <p className="text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 tabular-nums">
                {t.discovery.showingCount}{' '}
                <span className="font-semibold text-[#1C1E1C] dark:text-[#F4EFE6]">
                  {filteredDestinations.length}
                </span>{' '}
                {filteredDestinations.length === 1
                  ? t.discovery.destinationSingular
                  : t.discovery.destinationPlural}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-destinations"
                className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65"
              >
                {t.discovery.sortBy}
              </label>
              <select
                id="sort-destinations"
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    sortBy: e.target.value as DestinationFilters['sortBy'],
                  }))
                }
                className="rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3 py-1.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
              >
                <option value="featured">{t.discovery.sortFeatured}</option>
                <option value="duration-asc">{t.discovery.sortShortest}</option>
                <option value="duration-desc">{t.discovery.sortLongest}</option>
                <option value="name-asc">{t.discovery.sortAlpha}</option>
              </select>
            </div>
          </div>

          {filteredDestinations.length === 0 ? (
            <div className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/50 dark:bg-[#18201B] p-12 text-center">
              <p className="font-display text-2xl font-medium">{t.discovery.emptyHeading}</p>
              <p className="mt-2 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-md mx-auto">
                {t.discovery.emptyBody}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1A362B] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
              >
                <RotateCcw className="h-4 w-4" />
                {t.discovery.clearAll}
              </button>
            </div>
          ) : viewMode === 'map' ? (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-7 xl:sticky xl:top-24">
                <DestinationMap
                  destinations={filteredDestinations}
                  selectedId={selectedMapId}
                  onSelect={(id) => setSelectedMapId(id)}
                  heightClass="h-[460px] sm:h-[540px]"
                />
              </div>
              <div className="xl:col-span-5 space-y-4 max-h-[540px] overflow-y-auto pr-1">
                {filteredDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    onClick={() => setSelectedMapId(dest.id)}
                    className="cursor-pointer"
                  >
                    <DestinationCard
                      destination={dest}
                      variant="compact"
                      isSelected={dest.id === selectedMapId}
                      onHighlight={(id) => setSelectedMapId(id)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : isFiltering ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <DestinationCardSkeleton key={i} />
              ))}
            </div>
          ) : viewMode === 'list' ? (
            <div className="space-y-5">
              {paginatedDestinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} variant="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {paginatedDestinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} variant="grid" />
              ))}
            </div>
          )}

          {viewMode !== 'map' && totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-between pt-6 border-t border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10"
            >
              <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 tabular-nums">
                {t.discovery.pageOf} {currentPage} / {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 px-3.5 py-2 text-xs font-medium disabled:opacity-40 hover:border-[#C25E3A] transition-colors"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  {t.discovery.previous}
                </button>
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 px-3.5 py-2 text-xs font-medium disabled:opacity-40 hover:border-[#C25E3A] transition-colors"
                >
                  {t.discovery.next}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-xs"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-80 max-w-[85vw] bg-[#FAF7F2] dark:bg-[#18201B] p-6 overflow-y-auto shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={t.discovery.filters}
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
                <h2 className="font-display text-xl font-medium">{t.discovery.filters}</h2>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label={t.nav.closeMenu}
                  className="p-2 rounded-xl hover:bg-[#1C1E1C]/8 dark:hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderFilterControls()}
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="mt-6 w-full rounded-xl bg-[#1A362B] px-4 py-3 text-sm font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
              >
                {t.discovery.showResults} ({filteredDestinations.length})
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
