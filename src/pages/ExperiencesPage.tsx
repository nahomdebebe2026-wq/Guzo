import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, CalendarPlus, Heart, Search } from 'lucide-react';
import { ALL_CATEGORIES, getAllExperiences, getDestinationById } from '../data/destinations';
import { Destination, TravelCategory } from '../types/travel';
import { useGuzo } from '../hooks/useGuzoStore';
import { translateCategory } from '../i18n/translations';
import { DestinationImage } from '../components/ui/DestinationImage';
import { AddToTripModal } from '../components/ui/AddToTripModal';

export function ExperiencesPage() {
  const { language, t, isExperienceSaved, toggleSavedExperience } = useGuzo();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TravelCategory | 'All'>('All');
  const [modalTarget, setModalTarget] = useState<{
    destination: Destination;
    experienceId: string;
  } | null>(null);

  const allExperiences = useMemo(() => getAllExperiences(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allExperiences.filter((exp) => {
      if (selectedCategory !== 'All' && exp.category !== selectedCategory) return false;
      if (q) {
        const hay = `${exp.title} ${exp.titleAm} ${exp.destinationName} ${exp.destinationNameAm} ${exp.region} ${exp.regionAm} ${exp.summary} ${exp.summaryAm}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allExperiences, query, selectedCategory]);

  const activeDest = modalTarget?.destination;
  const activeExp = activeDest?.experiences.find((e) => e.id === modalTarget?.experienceId);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
        <div>
          <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
            {t.experiencesPage.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-tight mt-1">
            {t.experiencesPage.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-2xl">
            {t.experiencesPage.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-4 py-2.5 min-w-[260px]">
          <Search className="h-4 w-4 text-[#C25E3A] shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.experiencesPage.filterPlaceholder}
            aria-label={t.experiencesPage.filterPlaceholder}
            className="w-full bg-transparent text-sm focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            selectedCategory === 'All'
              ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
              : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
          }`}
        >
          {t.discovery.all} ({allExperiences.length})
        </button>
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
            }`}
          >
            {translateCategory(cat, language)}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((exp) => {
          const saved = isExperienceSaved(exp.id);
          const parentDest = getDestinationById(exp.destinationId);
          const title = language === 'am' ? exp.titleAm : exp.title;
          const summary = language === 'am' ? exp.summaryAm : exp.summary;
          const note = language === 'am' ? exp.illustrativeNoteAm : exp.illustrativeNote;
          const duration = language === 'am' ? exp.durationAm : exp.duration;
          const destName = language === 'am' ? exp.destinationNameAm : exp.destinationName;
          const region = language === 'am' ? exp.regionAm : exp.region;

          return (
            <article
              key={exp.id}
              className="flex flex-col sm:flex-row gap-5 rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] p-5"
            >
              <Link
                to={`/destinations/${exp.slug}`}
                className="sm:w-44 aspect-[4/3] sm:aspect-square shrink-0 overflow-hidden rounded-2xl"
              >
                <DestinationImage src={exp.image} alt={title} title={destName} />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 tabular-nums">
                      {destName} · {region} · {duration}
                    </p>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.82 }}
                      onClick={() => toggleSavedExperience(exp.id)}
                      aria-label={saved ? t.detail.saved : t.detail.savePlace}
                      className="p-2 rounded-full hover:bg-[#F1EBE1] dark:hover:bg-white/10"
                    >
                      <Heart
                        className={`h-4 w-4 ${saved ? 'fill-[#C25E3A] text-[#C25E3A]' : ''}`}
                      />
                    </motion.button>
                  </div>
                  <h2 className="font-display text-xl font-medium mt-1">{title}</h2>
                  <p className="mt-2 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 leading-relaxed">
                    {summary}
                  </p>
                  <p className="mt-2 text-[11px] text-[#1C1E1C]/55 dark:text-[#F4EFE6]/55">
                    {note}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 flex items-center justify-between gap-3">
                  <Link
                    to={`/destinations/${exp.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 hover:text-[#C25E3A]"
                  >
                    {t.experiencesPage.destGuide}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  {parentDest && (
                    <button
                      type="button"
                      onClick={() =>
                        setModalTarget({ destination: parentDest, experienceId: exp.id })
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A362B] px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      {t.experiencesPage.addToTrip}
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {activeDest && (
        <AddToTripModal
          isOpen={Boolean(modalTarget)}
          onClose={() => setModalTarget(null)}
          destination={activeDest}
          experience={activeExp}
        />
      )}
    </div>
  );
}
