import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  Clock,
  Compass,
  Expand,
  Heart,
  Landmark,
  MapPin,
  Share2,
  Sun,
} from 'lucide-react';
import { getDestinationById, getLocalizedDestField } from '../data/destinations';
import { useGuzo } from '../hooks/useGuzoStore';
import { translateBudget, translateCategory, translateStyle } from '../i18n/translations';
import { Destination, ExperienceItem } from '../types/travel';
import { formatCoordinates, shareContent } from '../utils/format';
import { DestinationImage } from '../components/ui/DestinationImage';
import { DestinationCard } from '../components/ui/DestinationCard';
import { ImageGalleryModal } from '../components/ui/ImageGalleryModal';
import { AddToTripModal } from '../components/ui/AddToTripModal';
import { DestinationMap } from '../features/map/DestinationMap';

export function DestinationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const destination = useMemo(() => (slug ? getDestinationById(slug) : undefined), [slug]);

  const {
    language,
    t,
    recordDestinationView,
    isDestinationSaved,
    toggleSavedDestination,
    isExperienceSaved,
    toggleSavedExperience,
    notify,
  } = useGuzo();

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [tripModalOpen, setTripModalOpen] = useState(false);
  const [selectedExpForTrip, setSelectedExpForTrip] = useState<ExperienceItem | undefined>(
    undefined
  );

  useEffect(() => {
    if (destination) {
      recordDestinationView(destination.id);
    }
  }, [destination, recordDestinationView]);

  if (!destination) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-24 text-center">
        <p className="text-xs font-medium text-[#C25E3A]">{t.detail.notFoundKicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium mt-2">
          {t.detail.notFoundHeading}
        </h1>
        <p className="mt-3 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70">
          {t.detail.notFoundBody}
        </p>
        <Link
          to="/destinations"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#1A362B] px-5 py-3 text-sm font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.detail.backToDestinations}
        </Link>
      </div>
    );
  }

  const destName = getLocalizedDestField(destination, language, 'name');
  const destRegion = getLocalizedDestField(destination, language, 'region');
  const destTagline = getLocalizedDestField(destination, language, 'tagline');
  const destIntro = getLocalizedDestField(destination, language, 'introduction');
  const destOverview = getLocalizedDestField(destination, language, 'overview');
  const destSeason = getLocalizedDestField(destination, language, 'bestSeason');
  const destClimate = getLocalizedDestField(destination, language, 'elevationOrClimate');
  const attractions = language === 'am' ? destination.attractionsAm : destination.attractions;
  const activities =
    language === 'am' ? destination.suggestedActivitiesAm : destination.suggestedActivities;
  const tips = language === 'am' ? destination.travelTipsAm : destination.travelTips;

  const saved = isDestinationSaved(destination.id);
  const relatedDestinations = destination.relatedIds
    .map((id) => getDestinationById(id))
    .filter((d): d is Destination => Boolean(d));

  const handleShare = async () => {
    const result = await shareContent({
      title: `${destName}, ${destRegion} — GUZO (ጉዞ)`,
      text: destTagline,
      url: window.location.href,
    });
    if (result === 'shared' || result === 'copied') {
      notify(
        result === 'copied' ? t.toasts.linkCopied : t.toasts.sharedDest,
        `${destName}, ${destRegion}`,
        'success'
      );
    } else {
      notify('Unable to copy link', 'Copy the browser address bar to share.', 'warning');
    }
  };

  return (
    <div className="pb-20">
      {/* Breadcrumb & Action Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#C25E3A] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.detail.allDestinations}
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => toggleSavedDestination(destination.id)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              saved
                ? 'border-[#C25E3A] bg-[#C25E3A]/10 text-[#C25E3A]'
                : 'border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 hover:border-[#C25E3A]'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-[#C25E3A]' : ''}`} />
            {saved ? t.detail.saved : t.detail.savePlace}
          </motion.button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 px-4 py-2 text-xs font-medium hover:border-[#C25E3A] transition-colors whitespace-nowrap shrink-0"
          >
            <Share2 className="h-4 w-4" />
            {t.detail.share}
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedExpForTrip(undefined);
              setTripModalOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1A362B] px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] transition-colors whitespace-nowrap shrink-0"
          >
            <CalendarPlus className="h-4 w-4" />
            {t.detail.addToPlanner}
          </button>
        </div>
      </div>

      {/* Editorial Title & Gallery */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
            {destRegion} · {destination.categories.map((c) => translateCategory(c, language)).join(' / ')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-2 [text-wrap:balance]">
            {destName}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1C1E1C]/80 dark:text-[#F4EFE6]/80 leading-relaxed">
            {destIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <button
            type="button"
            onClick={() => {
              setGalleryIndex(0);
              setGalleryOpen(true);
            }}
            className="group relative md:col-span-7 aspect-[16/10] md:aspect-auto md:min-h-[420px] overflow-hidden rounded-[1.75rem] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
          >
            <DestinationImage
              src={destination.galleryImages[0] || destination.heroImage}
              alt={destName}
              title={destName}
              focusClass={destination.imageFocus}
              priority
              className="transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-xl bg-black/60 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white">
              <Expand className="h-3.5 w-3.5" />
              {t.detail.openGallery} ({destination.galleryImages.length})
            </span>
          </button>

          <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-4">
            {destination.galleryImages.slice(1, 3).map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => {
                  setGalleryIndex(idx + 1);
                  setGalleryOpen(true);
                }}
                className="group relative aspect-[4/3] md:aspect-auto md:h-[202px] overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
              >
                <DestinationImage
                  src={img}
                  alt={`${destName} ${idx + 2}`}
                  title={destName}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Key Practical Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-6 rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/55 dark:bg-[#18201B] p-6">
          <div>
            <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C25E3A]" />
              {t.detail.estimatedDuration}
            </p>
            <p className="mt-1 font-display text-xl font-medium tabular-nums">
              {destination.estimatedDays} {t.detail.daysSuggested}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 flex items-center gap-1.5">
              <Sun className="h-3.5 w-3.5 text-[#C25E3A]" />
              {t.detail.bestSeason}
            </p>
            <p className="mt-1 text-sm font-semibold">{destSeason}</p>
          </div>
          <div>
            <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-[#C25E3A]" />
              {t.detail.styleAndBudget}
            </p>
            <p className="mt-1 text-sm font-semibold">
              {translateStyle(destination.travelStyle, language)} ·{' '}
              {translateBudget(destination.budgetTier, language)}
            </p>
            <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 mt-0.5 tabular-nums">
              {destination.dailyDemoEstimateEtb}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C25E3A]" />
              {t.detail.coordinatesAndClimate}
            </p>
            <p className="mt-1 font-mono text-xs tabular-nums">
              {formatCoordinates(destination.coordinates)}
            </p>
            <p className="text-xs text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 mt-0.5">
              {destClimate}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium">{t.detail.overview}</h2>
            <p className="mt-3 text-base text-[#1C1E1C]/80 dark:text-[#F4EFE6]/80 leading-relaxed">
              {destOverview}
            </p>
          </div>

          {/* Neighborhoods & Districts */}
          {destination.neighborhoods.length > 0 && (
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium">
                {t.detail.neighborhoodsHeading}
              </h2>
              <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 mt-1">
                {t.detail.neighborhoodsSub}
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destination.neighborhoods.map((nb) => (
                  <Link
                    key={nb.name}
                    to={`/destinations?neighborhood=${encodeURIComponent(nb.name)}`}
                    className="group rounded-2xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] px-4 py-3.5 hover:border-[#C25E3A] transition-colors"
                  >
                    <p className="text-sm font-semibold text-[#1C1E1C] dark:text-[#F4EFE6] group-hover:text-[#C25E3A] transition-colors">
                      {language === 'am' ? nb.nameAm : nb.name}
                    </p>
                    <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 mt-0.5 leading-relaxed">
                      {language === 'am' ? nb.characterAm : nb.character}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Notable Landmarks & Attractions */}
          {attractions.length > 0 && (
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium">
                {t.detail.attractionsHeading}
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {attractions.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-2xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/45 dark:bg-[#18201B]/70 px-4 py-3 text-sm font-medium"
                  >
                    <Landmark className="h-4 w-4 text-[#C25E3A] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Curated Experiences */}
          <div>
            <div className="mb-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium">
                {t.detail.bestExperiences}
              </h2>
              <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 mt-1">
                {t.detail.experiencesSub}
              </p>
            </div>
            <div className="space-y-4">
              {destination.experiences.map((exp) => {
                const expSaved = isExperienceSaved(exp.id);
                const expTitle = language === 'am' ? exp.titleAm : exp.title;
                const expSummary = language === 'am' ? exp.summaryAm : exp.summary;
                const expDuration = language === 'am' ? exp.durationAm : exp.duration;
                const expTime = language === 'am' ? exp.bestTimeOfDayAm : exp.bestTimeOfDay;
                const expNote =
                  language === 'am' ? exp.illustrativeNoteAm : exp.illustrativeNote;

                return (
                  <div
                    key={exp.id}
                    className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#C25E3A] font-medium tabular-nums">
                          {translateCategory(exp.category, language)} · {expDuration} · {expTime}
                        </p>
                        <h3 className="font-display text-xl font-medium mt-1">{expTitle}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSavedExperience(exp.id)}
                        aria-label={expSaved ? t.detail.saved : t.detail.savePlace}
                        className="p-2 rounded-full hover:bg-[#F1EBE1] dark:hover:bg-white/10 transition-colors shrink-0"
                      >
                        <Heart
                          className={`h-4 w-4 ${expSaved ? 'fill-[#C25E3A] text-[#C25E3A]' : ''}`}
                        />
                      </button>
                    </div>
                    <p className="mt-2 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 leading-relaxed">
                      {expSummary}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[11px] text-[#1C1E1C]/55 dark:text-[#F4EFE6]/55">
                        {expNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedExpForTrip(exp);
                          setTripModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A362B] dark:text-[#E59272] hover:text-[#C25E3A] whitespace-nowrap shrink-0"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" />
                        {t.card.addToTrip}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Suggested Activities */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium">
              {t.detail.suggestedActivities}
            </h2>
            <ul className="mt-4 space-y-3">
              {activities.map((activity, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/45 dark:bg-[#18201B]/60 px-4 py-3.5 text-sm leading-relaxed"
                >
                  <span className="font-mono text-xs font-medium text-[#C25E3A] mt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Practical Travel Tips */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium">{t.detail.travelTips}</h2>
            <ul className="mt-4 space-y-3">
              {tips.map((tip, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#1C1E1C]/80 dark:text-[#F4EFE6]/80 leading-relaxed"
                >
                  <Check className="h-4 w-4 text-[#1A362B] dark:text-[#E59272] shrink-0 mt-1" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Interactive Location Map Sidebar */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div>
            <h2 className="font-display text-xl font-medium">{t.detail.locationMap}</h2>
            <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 mt-0.5">
              {destName}, {destRegion} ·{' '}
              <span className="font-mono tabular-nums">
                {formatCoordinates(destination.coordinates)}
              </span>
            </p>
          </div>
          <DestinationMap
            destinations={[destination]}
            selectedId={destination.id}
            heightClass="h-[360px]"
            singleMode
          />
          <div className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/55 dark:bg-[#18201B] p-5 space-y-3">
            <p className="font-display text-lg font-medium">
              {t.detail.planAround} {destName}
            </p>
            <p className="text-xs text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 leading-relaxed">
              {t.detail.planAroundBody}
            </p>
            <p className="text-[11px] font-mono text-[#C25E3A] tabular-nums">
              {destination.dailyDemoEstimateEtb} · {t.detail.demoEstimateLabel}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedExpForTrip(undefined);
                setTripModalOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A362B] px-4 py-2.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] transition-colors"
            >
              <CalendarPlus className="h-4 w-4" />
              {t.detail.schedulePlanner}
            </button>
          </div>
        </aside>
      </section>

      {/* Related Destinations */}
      {relatedDestinations.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
              {t.detail.relatedKicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">
              {t.detail.relatedHeading}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedDestinations.map((rel) => (
              <DestinationCard key={rel.id} destination={rel} />
            ))}
          </div>
        </section>
      )}

      <ImageGalleryModal
        images={destination.galleryImages}
        activeIndex={galleryIndex}
        isOpen={galleryOpen}
        title={destName}
        subtitle={destRegion}
        onClose={() => setGalleryOpen(false)}
        onSelectIndex={setGalleryIndex}
      />

      <AddToTripModal
        isOpen={tripModalOpen}
        onClose={() => setTripModalOpen(false)}
        destination={destination}
        experience={selectedExpForTrip}
      />
    </div>
  );
}
