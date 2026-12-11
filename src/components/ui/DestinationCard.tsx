import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, CalendarPlus, Heart } from 'lucide-react';
import { getLocalizedDestField } from '../../data/destinations';
import { useGuzo } from '../../hooks/useGuzoStore';
import { translateBudget, translateCategory, translateStyle } from '../../i18n/translations';
import { Destination } from '../../types/travel';
import { DestinationImage } from './DestinationImage';
import { AddToTripModal } from './AddToTripModal';

interface DestinationCardProps {
  destination: Destination;
  variant?: 'grid' | 'list' | 'editorial' | 'compact';
  aspectClass?: string;
  isSelected?: boolean;
  onHighlight?: (destinationId: string) => void;
}

export function DestinationCard({
  destination,
  variant = 'grid',
  aspectClass = 'aspect-[4/3]',
  isSelected = false,
  onHighlight,
}: DestinationCardProps) {
  const { language, t, isDestinationSaved, toggleSavedDestination } = useGuzo();
  const [tripModalOpen, setTripModalOpen] = useState(false);
  const saved = isDestinationSaved(destination.id);

  const name = getLocalizedDestField(destination, language, 'name');
  const region = getLocalizedDestField(destination, language, 'region');
  const tagline = getLocalizedDestField(destination, language, 'tagline');
  const introduction = getLocalizedDestField(destination, language, 'introduction');
  const firstNeighborhood = destination.neighborhoods[0]
    ? language === 'am'
      ? destination.neighborhoods[0].nameAm
      : destination.neighborhoods[0].name
    : '';

  if (variant === 'list') {
    return (
      <>
        <article
          onMouseEnter={() => onHighlight?.(destination.id)}
          className={`group flex flex-col sm:flex-row overflow-hidden rounded-3xl border transition-all duration-200 bg-white dark:bg-[#18201B] ${
            isSelected
              ? 'border-[#C25E3A] ring-2 ring-[#C25E3A]/20'
              : 'border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 hover:border-[#1C1E1C]/25 dark:hover:border-[#F4EFE6]/25'
          }`}
        >
          <Link
            to={`/destinations/${destination.slug}`}
            className="relative sm:w-72 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden"
          >
            <DestinationImage
              src={destination.heroImage}
              alt={`${name}, ${region}`}
              title={name}
              subtitle={region}
              focusClass={destination.imageFocus}
              className="transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </Link>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 tabular-nums">
                  {region} · {destination.estimatedDays} {t.card.days}
                  {firstNeighborhood ? ` · ${firstNeighborhood}` : ''}
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.82 }}
                  onClick={() => toggleSavedDestination(destination.id)}
                  aria-label={saved ? `${t.detail.saved}: ${name}` : `${t.detail.savePlace}: ${name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 hover:bg-[#F1EBE1] dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
                >
                  <Heart
                    className={`h-4 w-4 transition-colors ${
                      saved
                        ? 'fill-[#C25E3A] text-[#C25E3A]'
                        : 'text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70'
                    }`}
                  />
                </motion.button>
              </div>

              <Link to={`/destinations/${destination.slug}`} className="block mt-1.5">
                <h3 className="font-display text-2xl font-medium text-[#1C1E1C] dark:text-[#F4EFE6] group-hover:text-[#C25E3A] transition-colors">
                  {name}
                </h3>
              </Link>
              <p className="mt-2 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 leading-relaxed line-clamp-2">
                {introduction}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65">
                {destination.categories
                  .slice(0, 2)
                  .map((c) => translateCategory(c, language))
                  .join(' · ')}{' '}
                · {translateBudget(destination.budgetTier, language)}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTripModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 hover:bg-[#F1EBE1] dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  {t.card.planTrip}
                </button>
                <Link
                  to={`/destinations/${destination.slug}`}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-medium rounded-xl bg-[#1A362B] text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.card.explore}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </article>
        <AddToTripModal
          isOpen={tripModalOpen}
          onClose={() => setTripModalOpen(false)}
          destination={destination}
        />
      </>
    );
  }

  if (variant === 'editorial') {
    return (
      <>
        <article
          onMouseEnter={() => onHighlight?.(destination.id)}
          className="group relative overflow-hidden rounded-[1.75rem] bg-[#1A362B] text-[#FAF7F2] flex flex-col justify-end min-h-[340px] h-full"
        >
          <Link
            to={`/destinations/${destination.slug}`}
            className="absolute inset-0 overflow-hidden"
            aria-label={`${t.card.explore} ${name}`}
          >
            <DestinationImage
              src={destination.heroImage}
              alt={`${name}, ${region}`}
              title={name}
              subtitle={region}
              focusClass={destination.imageFocus}
              className="transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
          </Link>

          <div className="relative z-10 p-6 flex flex-col justify-between h-full pointer-events-none">
            <div className="flex items-start justify-end pointer-events-auto">
              <motion.button
                type="button"
                whileTap={{ scale: 0.8 }}
                onClick={() => toggleSavedDestination(destination.id)}
                aria-label={saved ? `${t.detail.saved}: ${name}` : `${t.detail.savePlace}: ${name}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white hover:bg-black/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
              >
                <Heart
                  className={`h-4 w-4 transition-colors ${
                    saved ? 'fill-[#C25E3A] text-[#C25E3A]' : 'text-white'
                  }`}
                />
              </motion.button>
            </div>

            <div className="mt-auto pointer-events-auto">
              <p className="text-xs text-white/80 tabular-nums">
                {region} · {destination.estimatedDays} {t.card.days} ·{' '}
                {translateCategory(destination.categories[0], language)}
              </p>
              <Link to={`/destinations/${destination.slug}`} className="block mt-1">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-white group-hover:text-[#F4C4A8] transition-colors">
                  {name}
                </h3>
              </Link>
              <p className="mt-1.5 text-sm text-white/80 line-clamp-2 max-w-md">{tagline}</p>
            </div>
          </div>
        </article>
        <AddToTripModal
          isOpen={tripModalOpen}
          onClose={() => setTripModalOpen(false)}
          destination={destination}
        />
      </>
    );
  }

  return (
    <>
      <article
        onMouseEnter={() => onHighlight?.(destination.id)}
        className={`group flex flex-col overflow-hidden rounded-3xl border transition-all duration-200 bg-white dark:bg-[#18201B] ${
          isSelected
            ? 'border-[#C25E3A] ring-2 ring-[#C25E3A]/20'
            : 'border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 hover:border-[#1C1E1C]/25 dark:hover:border-[#F4EFE6]/25'
        }`}
      >
        <div className={`relative w-full overflow-hidden ${aspectClass}`}>
          <Link to={`/destinations/${destination.slug}`} className="block h-full w-full">
            <DestinationImage
              src={destination.heroImage}
              alt={`${name}, ${region}`}
              title={name}
              subtitle={region}
              focusClass={destination.imageFocus}
              className="transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </Link>
          <motion.button
            type="button"
            whileTap={{ scale: 0.8 }}
            onClick={() => toggleSavedDestination(destination.id)}
            aria-label={saved ? `${t.detail.saved}: ${name}` : `${t.detail.savePlace}: ${name}`}
            className="absolute top-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F2]/90 dark:bg-[#111613]/85 backdrop-blur-sm border border-[#1C1E1C]/10 dark:border-white/15 text-[#1C1E1C] dark:text-[#F4EFE6] hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                saved ? 'fill-[#C25E3A] text-[#C25E3A]' : ''
              }`}
            />
          </motion.button>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 tabular-nums">
              {region} · {destination.estimatedDays} {t.card.days}
              {firstNeighborhood ? ` · ${firstNeighborhood}` : ''}
            </p>
            <Link to={`/destinations/${destination.slug}`} className="block mt-1">
              <h3 className="font-display text-xl font-medium text-[#1C1E1C] dark:text-[#F4EFE6] group-hover:text-[#C25E3A] transition-colors">
                {name}
              </h3>
            </Link>
            {variant !== 'compact' && (
              <p className="mt-1.5 text-sm text-[#1C1E1C]/72 dark:text-[#F4EFE6]/72 line-clamp-2 leading-relaxed">
                {tagline}
              </p>
            )}
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 flex items-center justify-between gap-2">
            <span className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 truncate">
              {translateCategory(destination.categories[0], language)} ·{' '}
              {translateStyle(destination.travelStyle, language)}
            </span>
            <button
              type="button"
              onClick={() => setTripModalOpen(true)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1A362B] dark:text-[#E59272] hover:text-[#C25E3A] transition-colors whitespace-nowrap shrink-0"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              {t.card.addToTrip}
            </button>
          </div>
        </div>
      </article>
      <AddToTripModal
        isOpen={tripModalOpen}
        onClose={() => setTripModalOpen(false)}
        destination={destination}
      />
    </>
  );
}
