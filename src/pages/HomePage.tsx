import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CalendarPlus,
  Compass,
  Heart,
  Mail,
  MapPin,
  Search,
} from 'lucide-react';
import {
  ALL_CATEGORIES,
  DESTINATIONS,
  getAllExperiences,
  getDestinationById,
  getLocalizedDestField,
  PHOTO_ASSETS,
} from '../data/destinations';
import {
  CATEGORY_SPOTLIGHTS,
  FEATURED_COLLECTIONS,
  INSPIRATION_ARTICLES,
} from '../data/collections';
import { useGuzo } from '../hooks/useGuzoStore';
import { translateCategory } from '../i18n/translations';
import { Destination, TravelCategory } from '../types/travel';
import { DestinationImage } from '../components/ui/DestinationImage';
import { DestinationCard } from '../components/ui/DestinationCard';
import { AddToTripModal } from '../components/ui/AddToTripModal';

export function HomePage() {
  const navigate = useNavigate();
  const {
    language,
    t,
    recentlyViewedIds,
    recentSearches,
    recordSearchQuery,
    isExperienceSaved,
    toggleSavedExperience,
    newsletterEmail,
    subscribeNewsletter,
  } = useGuzo();

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TravelCategory | 'All'>('All');
  const [travelDate, setTravelDate] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState('');
  const [tripTargetDest, setTripTargetDest] = useState<Destination | null>(null);

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return DESTINATIONS.filter((d) => {
      const neighborhoodHit = d.neighborhoods.some(
        (n) => n.name.toLowerCase().includes(q) || n.nameAm.toLowerCase().includes(q)
      );
      const attractionHit =
        d.attractions.some((a) => a.toLowerCase().includes(q)) ||
        d.attractionsAm.some((a) => a.toLowerCase().includes(q));
      return (
        d.name.toLowerCase().includes(q) ||
        d.nameAm.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.regionAm.toLowerCase().includes(q) ||
        neighborhoodHit ||
        attractionHit
      );
    }).slice(0, 6);
  }, [searchQuery]);

  const trendingDestinations = useMemo(
    () => DESTINATIONS.filter((d) => d.featuredTier === 'trending').slice(0, 4),
    []
  );
  const hiddenGems = useMemo(
    () => DESTINATIONS.filter((d) => d.featuredTier === 'hidden-gem').slice(0, 4),
    []
  );
  const popularExperiences = useMemo(() => getAllExperiences().slice(0, 4), []);
  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => getDestinationById(id))
        .filter((d): d is Destination => Boolean(d))
        .slice(0, 4),
    [recentlyViewedIds]
  );

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      recordSearchQuery(searchQuery.trim());
    }
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedCategory !== 'All') params.set('category', selectedCategory);
    if (travelDate) params.set('date', travelDate);
    navigate(`/destinations?${params.toString()}`);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = emailInput.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError(t.home.newsletterInvalid);
      return;
    }
    setEmailError('');
    subscribeNewsletter(cleaned);
    setEmailInput('');
  };

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="relative min-h-[620px] lg:min-h-[680px] flex items-end">
        <div className="absolute inset-0 overflow-hidden bg-[#1A362B]">
          <motion.div style={{ y: heroParallaxY, opacity: heroOpacity }} className="h-[112%] w-full">
            <DestinationImage
              src={PHOTO_ASSETS.lalibela}
              alt={
                language === 'am'
                  ? 'የላሊበላ ደጋማ ተራሮች እና ውቅር ቅርስ በጸሐይ መውጫ'
                  : 'Monolithic rock-hewn sanctuary in Lalibela highlands at golden hour'
              }
              title={language === 'am' ? 'ላሊበላ · ኢትዮጵያ' : 'Lalibela · Ethiopia'}
              priority
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#111613]/92 via-[#111613]/48 to-[#111613]/20" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-[#F4C4A8] mb-3">
              {t.hero.kicker}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#FAF7F2] leading-[1.08] [text-wrap:balance]">
              {t.brand.heroHeadline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#FAF7F2]/85 max-w-2xl leading-relaxed">
              {t.brand.heroDescription}
            </p>
          </div>

          {/* Floating Search Panel */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-8 rounded-3xl bg-[#FAF7F2]/96 dark:bg-[#18201B]/96 backdrop-blur-md border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/12 p-3 sm:p-4 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="relative md:col-span-5">
                <label htmlFor="hero-dest-search" className="sr-only">
                  {t.hero.searchPlaceholder}
                </label>
                <div className="flex items-center gap-3 rounded-2xl bg-white dark:bg-[#111613] border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/12 px-4 py-3">
                  <Search className="h-4 w-4 text-[#C25E3A] shrink-0" />
                  <input
                    id="hero-dest-search"
                    type="text"
                    value={searchQuery}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    placeholder={t.hero.searchPlaceholder}
                    className="w-full bg-transparent text-sm text-[#1C1E1C] dark:text-[#F4EFE6] placeholder:text-[#1C1E1C]/45 dark:placeholder:text-[#F4EFE6]/45 focus:outline-none"
                  />
                </div>

                {/* Live Search Suggestions & Recent Searches */}
                {showSuggestions && (searchSuggestions.length > 0 || recentSearches.length > 0) && (
                  <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl bg-[#FAF7F2] dark:bg-[#18201B] border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 shadow-xl p-2">
                    {searchSuggestions.length > 0 ? (
                      <div>
                        <p className="px-3 py-1.5 text-[11px] font-medium text-[#1C1E1C]/55 dark:text-[#F4EFE6]/55">
                          {t.hero.matchingPlaces}
                        </p>
                        {searchSuggestions.map((dest) => (
                          <button
                            key={dest.id}
                            type="button"
                            onMouseDown={() => navigate(`/destinations/${dest.slug}`)}
                            className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F1EBE1] dark:hover:bg-white/10 transition-colors"
                          >
                            <span className="flex items-center gap-2 font-medium">
                              <MapPin className="h-3.5 w-3.5 text-[#C25E3A]" />
                              {getLocalizedDestField(dest, language, 'name')}
                            </span>
                            <span className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 truncate max-w-[160px]">
                              {dest.neighborhoods[0]
                                ? `${language === 'am' ? dest.neighborhoods[0].nameAm : dest.neighborhoods[0].name} · `
                                : ''}
                              {getLocalizedDestField(dest, language, 'region')}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div>
                        <p className="px-3 py-1.5 text-[11px] font-medium text-[#1C1E1C]/55 dark:text-[#F4EFE6]/55">
                          {t.hero.recentSearches}
                        </p>
                        <div className="flex flex-wrap gap-1.5 px-2 pb-1.5">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onMouseDown={() => {
                                setSearchQuery(term);
                                setShowSuggestions(false);
                              }}
                              className="rounded-xl border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 px-3 py-1.5 text-xs font-medium hover:border-[#C25E3A] transition-colors"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="md:col-span-3">
                <label htmlFor="hero-category-select" className="sr-only">
                  {t.discovery.category}
                </label>
                <div className="flex items-center gap-2.5 rounded-2xl bg-white dark:bg-[#111613] border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/12 px-4 py-3">
                  <Compass className="h-4 w-4 text-[#1A362B] dark:text-[#E59272] shrink-0" />
                  <select
                    id="hero-category-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as TravelCategory | 'All')}
                    className="w-full bg-transparent text-sm text-[#1C1E1C] dark:text-[#F4EFE6] focus:outline-none"
                  >
                    <option value="All">{t.hero.allCategories}</option>
                    {ALL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {translateCategory(cat, language)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="hero-date-input" className="sr-only">
                  {t.modal.startDate}
                </label>
                <div className="flex items-center gap-2 rounded-2xl bg-white dark:bg-[#111613] border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/12 px-3.5 py-3">
                  <Calendar className="h-4 w-4 text-[#1A362B] dark:text-[#E59272] shrink-0" />
                  <input
                    id="hero-date-input"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    aria-label={t.modal.startDate}
                    className="w-full bg-transparent text-xs sm:text-sm text-[#1C1E1C] dark:text-[#F4EFE6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#1A362B] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] px-5 py-3 text-sm font-medium text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.searchButton}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. TRENDING DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
              {t.home.trendingKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mt-1 [text-wrap:balance]">
              {t.home.trendingHeading}
            </h2>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A362B] dark:text-[#E59272] hover:text-[#C25E3A] transition-colors whitespace-nowrap shrink-0"
          >
            {language === 'am'
              ? `ሁሉንም ${DESTINATIONS.length} የኢትዮጵያ መዳረሻዎች ይመልከቱ`
              : `Browse all ${DESTINATIONS.length} Ethiopian destinations`}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {trendingDestinations[0] && (
            <div className="lg:col-span-6 lg:min-h-[480px]">
              <DestinationCard destination={trendingDestinations[0]} variant="editorial" />
            </div>
          )}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {trendingDestinations.slice(1, 3).map((dest) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                aspectClass="aspect-[4/3]"
              />
            ))}
            {trendingDestinations[3] && (
              <div className="sm:col-span-2">
                <DestinationCard destination={trendingDestinations[3]} variant="list" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. POPULAR EXPERIENCES */}
      <section className="border-y border-[#1C1E1C]/8 dark:border-[#F4EFE6]/8 bg-[#F1EBE1]/55 dark:bg-[#151B17]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
                {t.home.experiencesKicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mt-1">
                {t.home.experiencesHeading}
              </h2>
            </div>
            <Link
              to="/experiences"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A362B] dark:text-[#E59272] hover:text-[#C25E3A] transition-colors whitespace-nowrap shrink-0"
            >
              {t.home.allExperiences}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {popularExperiences.map((exp, index) => {
              const saved = isExperienceSaved(exp.id);
              const parentDest = getDestinationById(exp.destinationId);
              const expTitle = language === 'am' ? exp.titleAm : exp.title;
              const expSummary = language === 'am' ? exp.summaryAm : exp.summary;
              const expDuration = language === 'am' ? exp.durationAm : exp.duration;
              const expTime = language === 'am' ? exp.bestTimeOfDayAm : exp.bestTimeOfDay;
              const expDestName = language === 'am' ? exp.destinationNameAm : exp.destinationName;

              return (
                <article
                  key={exp.id}
                  className="flex flex-col sm:flex-row gap-5 rounded-3xl bg-[#FAF7F2] dark:bg-[#18201B] border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 p-4 sm:p-5"
                >
                  <Link
                    to={`/destinations/${exp.slug}`}
                    className="sm:w-44 aspect-[4/3] sm:aspect-square shrink-0 overflow-hidden rounded-2xl"
                  >
                    <DestinationImage src={exp.image} alt={expTitle} title={expDestName} />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 tabular-nums">
                          0{index + 1}. {expDestName} · {expDuration}
                        </p>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.82 }}
                          onClick={() => toggleSavedExperience(exp.id)}
                          aria-label={saved ? t.detail.saved : t.detail.savePlace}
                          className="p-2 rounded-full hover:bg-[#F1EBE1] dark:hover:bg-white/10 transition-colors"
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              saved ? 'fill-[#C25E3A] text-[#C25E3A]' : ''
                            }`}
                          />
                        </motion.button>
                      </div>
                      <Link to={`/destinations/${exp.slug}`}>
                        <h3 className="font-display text-xl font-medium mt-1 hover:text-[#C25E3A] transition-colors">
                          {expTitle}
                        </h3>
                      </Link>
                      <p className="mt-2 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 leading-relaxed">
                        {expSummary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 flex items-center justify-between gap-2">
                      <span className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60">
                        {translateCategory(exp.category, language)} · {expTime}
                      </span>
                      {parentDest && (
                        <button
                          type="button"
                          onClick={() => setTripTargetDest(parentDest)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#1A362B] dark:text-[#E59272] hover:text-[#C25E3A] whitespace-nowrap shrink-0"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          {t.card.planTrip}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HIDDEN GEMS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
              {t.home.hiddenGemsKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight [text-wrap:balance]">
              {t.home.hiddenGemsHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 leading-relaxed">
              {t.home.hiddenGemsLead}
            </p>
            <div className="pt-2">
              <Link
                to="/destinations?style=Expedition"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#1A362B] px-5 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] transition-colors"
              >
                {t.home.exploreQuieter}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {hiddenGems.map((dest, idx) => (
              <div key={dest.id} className={idx % 2 === 1 ? 'sm:mt-8' : ''}>
                <DestinationCard
                  destination={dest}
                  aspectClass={idx === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED ETHIOPIAN COLLECTIONS */}
      <section className="bg-[#1A362B] text-[#FAF7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#F4C4A8]">{t.home.collectionsKicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mt-1 [text-wrap:balance]">
              {t.home.collectionsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_COLLECTIONS.map((col, idx) => {
              const colTitle = language === 'am' ? col.titleAm : col.title;
              const colSubtitle = language === 'am' ? col.subtitleAm : col.subtitle;
              const colDescription = language === 'am' ? col.descriptionAm : col.description;
              const colCountLabel =
                language === 'am' ? col.curatedCountLabelAm : col.curatedCountLabel;

              return (
                <article
                  key={col.id}
                  className={`group relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                    idx === 0 ? 'md:row-span-2' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <p className="text-xs text-[#F4C4A8] tabular-nums">
                      {colCountLabel} · {colSubtitle}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                      {colTitle}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed max-w-lg">
                      {colDescription}
                    </p>
                  </div>

                  <div
                    className={`relative overflow-hidden rounded-2xl ${
                      idx === 0 ? 'aspect-[16/10]' : 'aspect-[16/9]'
                    }`}
                  >
                    <DestinationImage
                      src={col.image}
                      alt={colTitle}
                      title={colTitle}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/70">
                      {col.destinationIds.slice(0, 4).map((id) => {
                        const d = getDestinationById(id);
                        return d ? (
                          <Link
                            key={id}
                            to={`/destinations/${d.slug}`}
                            className="hover:text-[#F4C4A8] transition-colors"
                          >
                            {getLocalizedDestField(d, language, 'name')}
                          </Link>
                        ) : null;
                      })}
                    </div>
                    <Link
                      to={`/destinations?collection=${col.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#F4C4A8] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.home.openCollection}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. DESTINATION CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mb-10">
          <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
            {t.home.categoriesKicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mt-1">
            {t.home.categoriesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORY_SPOTLIGHTS.map((item) => (
            <Link
              key={item.category}
              to={`/destinations?category=${encodeURIComponent(item.category)}`}
              className="group relative overflow-hidden rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] p-5 hover:border-[#C25E3A] transition-colors flex flex-col justify-between min-h-[150px]"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-medium group-hover:text-[#C25E3A] transition-colors">
                  {translateCategory(item.category, language)}
                </h3>
                <ArrowUpRight className="h-4 w-4 text-[#1C1E1C]/45 dark:text-[#F4EFE6]/45 group-hover:text-[#C25E3A] transition-colors shrink-0" />
              </div>
              <p className="mt-4 text-xs text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 leading-relaxed">
                {language === 'am' ? item.noteAm : item.note}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. TRAVEL INSPIRATION */}
      <section className="border-t border-[#1C1E1C]/8 dark:border-[#F4EFE6]/8 bg-[#F1EBE1]/45 dark:bg-[#151B17]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="mb-10">
            <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
              {t.home.inspirationKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight mt-1">
              {t.home.inspirationHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSPIRATION_ARTICLES.map((article) => {
              const dest = getDestinationById(article.destinationId);
              const artTitle = language === 'am' ? article.titleAm : article.title;
              const artKicker = language === 'am' ? article.kickerAm : article.kicker;
              const artReadTime = language === 'am' ? article.readTimeAm : article.readTime;
              const artExcerpt = language === 'am' ? article.excerptAm : article.excerpt;

              return (
                <article
                  key={article.id}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-[#FAF7F2] dark:bg-[#18201B] border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10"
                >
                  <Link
                    to={dest ? `/destinations/${dest.slug}` : '/destinations'}
                    className="aspect-[16/10] overflow-hidden"
                  >
                    <DestinationImage
                      src={article.image}
                      alt={artTitle}
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60">
                        {artKicker} · {artReadTime}
                      </p>
                      <Link to={dest ? `/destinations/${dest.slug}` : '/destinations'}>
                        <h3 className="font-display text-xl font-medium mt-2 group-hover:text-[#C25E3A] transition-colors">
                          {artTitle}
                        </h3>
                      </Link>
                      <p className="mt-2 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 leading-relaxed">
                        {artExcerpt}
                      </p>
                    </div>
                    {dest && (
                      <Link
                        to={`/destinations/${dest.slug}`}
                        className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[#1A362B] dark:text-[#E59272] hover:text-[#C25E3A]"
                      >
                        {t.home.readGuide} · {getLocalizedDestField(dest, language, 'name')}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. RECENTLY VIEWED DESTINATIONS */}
      {recentlyViewed.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
                {t.home.recentKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight mt-1">
                {t.home.recentHeading}
              </h2>
            </div>
            <Link
              to="/saved"
              className="text-xs font-medium text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#C25E3A]"
            >
              {t.home.viewHistory}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentlyViewed.map((dest) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                variant="compact"
                aspectClass="aspect-[4/3]"
              />
            ))}
          </div>
        </section>
      )}

      {/* 9. NEWSLETTER SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[2rem] bg-[#1A362B] text-[#FAF7F2] px-6 py-12 sm:px-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium text-[#F4C4A8]">{t.home.newsletterKicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight [text-wrap:balance]">
              {t.home.newsletterHeading}
            </h2>
            <p className="text-sm text-[#FAF7F2]/80 max-w-xl leading-relaxed">
              {t.home.newsletterBody}
            </p>
          </div>

          <div className="lg:col-span-5">
            {newsletterEmail ? (
              <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
                <p className="text-sm font-medium text-[#FAF7F2]">
                  {t.home.newsletterSubscribed} {newsletterEmail}
                </p>
                <p className="text-xs text-[#FAF7F2]/75 mt-1">{t.home.newsletterThanks}</p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email
                  </label>
                  <div className="flex-1 flex items-center gap-2.5 rounded-2xl bg-[#FAF7F2] text-[#1C1E1C] px-4 py-3">
                    <Mail className="h-4 w-4 text-[#1A362B]/60 shrink-0" />
                    <input
                      id="newsletter-email"
                      type="email"
                      value={emailInput}
                      onChange={(e) => {
                        setEmailInput(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder={t.home.newsletterPlaceholder}
                      className="w-full bg-transparent text-sm focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-2xl bg-[#C25E3A] hover:bg-[#A94E2E] px-6 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.home.newsletterSubmit}
                  </button>
                </div>
                {emailError && (
                  <p className="text-xs text-[#F4C4A8]" role="alert">
                    {emailError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {tripTargetDest && (
        <AddToTripModal
          isOpen={Boolean(tripTargetDest)}
          onClose={() => setTripTargetDest(null)}
          destination={tripTargetDest}
        />
      )}
    </div>
  );
}
