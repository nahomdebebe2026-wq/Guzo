import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Compass, Heart, Trash2 } from 'lucide-react';
import { getAllExperiences, getDestinationById } from '../data/destinations';
import { useGuzo } from '../hooks/useGuzoStore';
import { Destination } from '../types/travel';
import { formatTripDateRange } from '../utils/format';
import { DestinationCard } from '../components/ui/DestinationCard';

export function SavedPlacesPage() {
  const {
    language,
    t,
    savedDestinationIds,
    savedExperienceIds,
    recentlyViewedIds,
    trips,
    toggleSavedExperience,
  } = useGuzo();

  const [activeTab, setActiveTab] = useState<'destinations' | 'experiences' | 'recent' | 'trips'>(
    'destinations'
  );

  const savedDestinations = useMemo(
    () =>
      savedDestinationIds
        .map((id) => getDestinationById(id))
        .filter((d): d is Destination => Boolean(d)),
    [savedDestinationIds]
  );

  const savedExperiences = useMemo(() => {
    const all = getAllExperiences();
    return all.filter((e) => savedExperienceIds.includes(e.id));
  }, [savedExperienceIds]);

  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => getDestinationById(id))
        .filter((d): d is Destination => Boolean(d)),
    [recentlyViewedIds]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
        <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
          {t.saved.kicker}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-tight mt-1">
          {t.saved.heading}
        </h1>
        <p className="mt-2 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-2xl">
          {t.saved.subtitle}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('destinations')}
          className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
            activeTab === 'destinations'
              ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
              : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
          }`}
        >
          {t.saved.tabDestinations} ({savedDestinations.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('experiences')}
          className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
            activeTab === 'experiences'
              ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
              : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
          }`}
        >
          {t.saved.tabExperiences} ({savedExperiences.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('recent')}
          className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
            activeTab === 'recent'
              ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
              : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
          }`}
        >
          {t.saved.tabRecent} ({recentlyViewed.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('trips')}
          className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
            activeTab === 'trips'
              ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
              : 'border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:border-[#C25E3A]'
          }`}
        >
          {t.saved.tabTrips} ({trips.length})
        </button>
      </div>

      <div className="mt-8">
        {activeTab === 'destinations' && (
          <>
            {savedDestinations.length === 0 ? (
              <div className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/45 dark:bg-[#18201B] p-12 text-center">
                <Heart className="h-8 w-8 mx-auto text-[#C25E3A] mb-3" />
                <p className="font-display text-2xl font-medium">{t.saved.emptyDestHeading}</p>
                <p className="mt-2 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-md mx-auto">
                  {t.saved.emptyDestBody}
                </p>
                <Link
                  to="/destinations"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1A362B] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
                >
                  {t.saved.exploreDests}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedDestinations.map((dest) => (
                  <DestinationCard key={dest.id} destination={dest} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'experiences' && (
          <>
            {savedExperiences.length === 0 ? (
              <div className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/45 dark:bg-[#18201B] p-12 text-center">
                <Compass className="h-8 w-8 mx-auto text-[#C25E3A] mb-3" />
                <p className="font-display text-2xl font-medium">{t.saved.emptyExpHeading}</p>
                <p className="mt-2 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-md mx-auto">
                  {t.saved.emptyExpBody}
                </p>
                <Link
                  to="/experiences"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1A362B] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
                >
                  {t.saved.browseExps}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {savedExperiences.map((exp) => {
                  const expTitle = language === 'am' ? exp.titleAm : exp.title;
                  const expSummary = language === 'am' ? exp.summaryAm : exp.summary;
                  const expDuration = language === 'am' ? exp.durationAm : exp.duration;
                  const expDest = language === 'am' ? exp.destinationNameAm : exp.destinationName;
                  const expRegion = language === 'am' ? exp.regionAm : exp.region;

                  return (
                    <div
                      key={exp.id}
                      className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] p-5 flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="text-xs text-[#C25E3A] font-medium tabular-nums">
                          {expDest} · {expRegion} · {expDuration}
                        </p>
                        <Link to={`/destinations/${exp.slug}`}>
                          <h3 className="font-display text-xl font-medium mt-1 hover:text-[#C25E3A]">
                            {expTitle}
                          </h3>
                        </Link>
                        <p className="mt-2 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75">
                          {expSummary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSavedExperience(exp.id)}
                        aria-label={t.toasts.removedExp}
                        className="p-2 rounded-xl text-[#C25E3A] hover:bg-[#C25E3A]/10 shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {activeTab === 'recent' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentlyViewed.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} variant="compact" />
            ))}
          </div>
        )}

        {activeTab === 'trips' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trips.map((trip) => (
              <div
                key={trip.id}
                className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#C25E3A] font-medium flex items-center gap-1.5 tabular-nums">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatTripDateRange(trip.startDate, trip.endDate, language)} ·{' '}
                    {trip.days.length} {t.planner.days}
                  </p>
                  <h3 className="font-display text-2xl font-medium mt-1">{trip.title}</h3>
                  {trip.notes && (
                    <p className="mt-2 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75">
                      {trip.notes}
                    </p>
                  )}
                </div>
                <div className="mt-5 pt-4 border-t border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 flex items-center justify-between">
                  <span className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 tabular-nums">
                    {trip.destinationIds.length} {t.saved.stopsLabel} ·{' '}
                    {trip.days.reduce((sum, d) => sum + d.activities.length, 0)}{' '}
                    {t.saved.activitiesLabel}
                  </span>
                  <Link
                    to="/planner"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A362B] dark:text-[#E59272] hover:text-[#C25E3A]"
                  >
                    {t.saved.openInPlanner}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
