import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { getLocalizedDestField } from '../../data/destinations';
import { useGuzo } from '../../hooks/useGuzoStore';
import { Destination } from '../../types/travel';
import { formatCoordinates } from '../../utils/format';
import { DestinationImage } from '../../components/ui/DestinationImage';

interface DestinationMapProps {
  destinations: Destination[];
  selectedId?: string | null;
  onSelect?: (destinationId: string) => void;
  heightClass?: string;
  singleMode?: boolean;
}

function createPinIcon(isSelected: boolean) {
  const fill = isSelected ? '#C25E3A' : '#1A362B';
  const size = isSelected ? 34 : 26;
  const ring = isSelected
    ? '<circle cx="17" cy="17" r="15" fill="#C25E3A" fill-opacity="0.22" />'
    : '';
  return L.divIcon({
    className: 'guzo-custom-marker',
    html: `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 4px 8px rgba(0,0,0,0.28));">
      ${ring}
      <circle cx="17" cy="17" r="${isSelected ? 10 : 8}" fill="${fill}" stroke="#FAF7F2" stroke-width="2.5"/>
      <circle cx="17" cy="17" r="3" fill="#FAF7F2"/>
    </svg>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function MapController({
  destinations,
  selectedId,
  singleMode,
}: {
  destinations: Destination[];
  selectedId?: string | null;
  singleMode?: boolean;
}) {
  const map = useMap();

  useEffect(() => {
    const selected = destinations.find((d) => d.id === selectedId);
    if (selected) {
      map.flyTo(selected.coordinates, singleMode ? 8 : Math.max(map.getZoom(), 6), {
        duration: 0.7,
      });
      return;
    }

    if (destinations.length === 1) {
      map.setView(destinations[0].coordinates, 8);
    } else if (destinations.length > 1) {
      const bounds = L.latLngBounds(destinations.map((d) => d.coordinates));
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 7 });
    }
  }, [destinations, selectedId, singleMode, map]);

  return null;
}

export function DestinationMap({
  destinations,
  selectedId,
  onSelect,
  heightClass = 'h-[480px]',
  singleMode = false,
}: DestinationMapProps) {
  const { language, t } = useGuzo();
  const [tileErrors, setTileErrors] = useState(0);
  const [tilesLoaded, setTilesLoaded] = useState(false);

  const selectedDestination = useMemo(
    () => destinations.find((d) => d.id === selectedId) ?? destinations[0],
    [destinations, selectedId]
  );

  const initialCenter: [number, number] = selectedDestination
    ? selectedDestination.coordinates
    : [9.0192, 38.7525];

  const ethiopiaBounds = useMemo(() => {
    if (destinations.length === 0) {
      return { minLat: 3.5, maxLat: 15.0, minLng: 33.5, maxLng: 44.5 };
    }
    const lats = destinations.map((d) => d.coordinates[0]);
    const lngs = destinations.map((d) => d.coordinates[1]);
    const minLat = Math.min(...lats, 4.5);
    const maxLat = Math.max(...lats, 14.5);
    const minLng = Math.min(...lngs, 34.5);
    const maxLng = Math.max(...lngs, 43.0);
    return {
      minLat: minLat - 0.8,
      maxLat: maxLat + 0.8,
      minLng: minLng - 1.0,
      maxLng: maxLng + 1.0,
    };
  }, [destinations]);

  const showFallbackAtlas = !tilesLoaded && tileErrors >= 4;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 bg-[#EAE3D5] dark:bg-[#161D19] ${heightClass}`}
    >
      {showFallbackAtlas ? (
        <div className="relative h-full w-full flex flex-col justify-between p-6 bg-gradient-to-br from-[#EFE8DA] via-[#E5DEC9] to-[#D9D1BC] dark:from-[#16201A] dark:via-[#121A15] dark:to-[#0E1411]">
          <div className="flex items-start justify-between gap-4 z-10">
            <div>
              <p className="text-xs font-medium text-[#C25E3A] flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" />
                {language === 'am' ? 'የኢትዮጵያ መገኛ ካርታ' : 'Ethiopian Coordinate Atlas'}
              </p>
              <p className="text-xs text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 mt-1 max-w-md">
                {language === 'am'
                  ? 'የOpenStreetMap ካርታ አልተጫነም፤ የከተሞቹ ነጥቦች በትክክለኛ መገኛቸው ከዚህ በታች ይሰራሉ።'
                  : 'OpenStreetMap tiles are currently unreachable in this network environment. Interactive Ethiopian pins remain active below.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTileErrors(0)}
              className="rounded-xl bg-white/80 dark:bg-[#1C241F] px-3 py-1.5 text-xs font-medium border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 hover:border-[#C25E3A] transition-colors shrink-0"
            >
              {language === 'am' ? 'እንደገና ሞክር' : 'Retry tiles'}
            </button>
          </div>

          <div className="relative flex-1 my-4 rounded-2xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 overflow-hidden bg-[#FAF7F2]/55 dark:bg-[#111613]/55">
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full opacity-20"
              preserveAspectRatio="none"
            >
              {[20, 40, 60, 80].map((pct) => (
                <g key={pct}>
                  <line
                    x1={`${pct}%`}
                    y1="0%"
                    x2={`${pct}%`}
                    y2="100%"
                    stroke="currentColor"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="0%"
                    y1={`${pct}%`}
                    x2="100%"
                    y2={`${pct}%`}
                    stroke="currentColor"
                    strokeDasharray="4 4"
                  />
                </g>
              ))}
            </svg>

            {destinations.map((dest) => {
              const lngSpan = Math.max(0.5, ethiopiaBounds.maxLng - ethiopiaBounds.minLng);
              const latSpan = Math.max(0.5, ethiopiaBounds.maxLat - ethiopiaBounds.minLat);
              const xPct =
                ((dest.coordinates[1] - ethiopiaBounds.minLng) / lngSpan) * 80 + 10;
              const yPct =
                ((ethiopiaBounds.maxLat - dest.coordinates[0]) / latSpan) * 76 + 12;
              const active = dest.id === selectedDestination?.id;
              const destName = getLocalizedDestField(dest, language, 'name');
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => onSelect?.(dest.id)}
                  style={{ left: `${xPct}%`, top: `${yPct}%` }}
                  aria-label={destName}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all ${
                    active
                      ? 'z-20 bg-[#C25E3A] text-white scale-110 shadow-md'
                      : 'z-10 bg-[#1A362B] text-[#FAF7F2] hover:scale-105'
                  }`}
                >
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="whitespace-nowrap">{destName}</span>
                </button>
              );
            })}
          </div>

          {selectedDestination && (
            <div className="z-10 flex items-center justify-between gap-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#18201B] border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 p-3.5">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 tabular-nums">
                  {formatCoordinates(selectedDestination.coordinates)}
                </p>
                <p className="font-display text-base font-medium truncate">
                  {getLocalizedDestField(selectedDestination, language, 'name')},{' '}
                  {getLocalizedDestField(selectedDestination, language, 'region')}
                </p>
              </div>
              <Link
                to={`/destinations/${selectedDestination.slug}`}
                className="inline-flex items-center gap-1 rounded-xl bg-[#1A362B] px-3.5 py-2 text-xs font-medium text-[#FAF7F2] dark:bg-[#C25E3A] shrink-0"
              >
                {t.card.explore}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      ) : (
        <MapContainer
          center={initialCenter}
          zoom={singleMode ? 8 : 6}
          scrollWheelZoom={false}
          className="guzo-leaflet-container h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            eventHandlers={{
              tileload: () => setTilesLoaded(true),
              tileerror: () => setTileErrors((c) => c + 1),
            }}
          />
          <MapController
            destinations={destinations}
            selectedId={selectedId}
            singleMode={singleMode}
          />
          {destinations.map((dest) => {
            const isSelected = dest.id === selectedId;
            const destName = getLocalizedDestField(dest, language, 'name');
            const destRegion = getLocalizedDestField(dest, language, 'region');
            const destTagline = getLocalizedDestField(dest, language, 'tagline');
            return (
              <Marker
                key={dest.id}
                position={dest.coordinates}
                icon={createPinIcon(isSelected)}
                eventHandlers={{
                  click: () => onSelect?.(dest.id),
                }}
              >
                <Popup>
                  <div className="w-60 overflow-hidden bg-[#FAF7F2] dark:bg-[#18201B] text-[#1C1E1C] dark:text-[#F4EFE6]">
                    <div className="h-28 w-full overflow-hidden">
                      <DestinationImage
                        src={dest.heroImage}
                        alt={destName}
                        title={destName}
                        focusClass={dest.imageFocus}
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="text-[11px] text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 tabular-nums">
                        {destRegion} · {dest.estimatedDays} {t.card.days}
                      </p>
                      <h4 className="font-display text-base font-medium mt-0.5">{destName}</h4>
                      <p className="text-xs text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 mt-1 line-clamp-2">
                        {destTagline}
                      </p>
                      <Link
                        to={`/destinations/${dest.slug}`}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#C25E3A] hover:underline"
                      >
                        {t.card.explore}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      )}

      {/* Floating Synchronized Info Strip in multi-marker mode */}
      {!showFallbackAtlas && !singleMode && selectedDestination && (
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-[400] flex justify-start">
          <div className="pointer-events-auto flex items-center justify-between gap-4 rounded-2xl bg-[#FAF7F2]/95 dark:bg-[#18201B]/95 backdrop-blur-md border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 px-4 py-3 shadow-lg max-w-md w-full">
            <div className="min-w-0">
              <p className="text-[11px] font-mono text-[#C25E3A] tabular-nums">
                {formatCoordinates(selectedDestination.coordinates)} ·{' '}
                {getLocalizedDestField(selectedDestination, language, 'region')}
              </p>
              <p className="font-display text-base font-medium truncate">
                {getLocalizedDestField(selectedDestination, language, 'name')}
              </p>
            </div>
            <Link
              to={`/destinations/${selectedDestination.slug}`}
              className="inline-flex items-center gap-1 rounded-xl bg-[#1A362B] px-3.5 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] transition-colors shrink-0 whitespace-nowrap"
            >
              {t.card.explore}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
