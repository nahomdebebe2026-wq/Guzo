import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import {
  Calendar,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { DESTINATIONS, getDestinationById, getLocalizedDestField } from '../data/destinations';
import { useGuzo } from '../hooks/useGuzoStore';
import { Destination } from '../types/travel';
import { calculateTripDaysCount, formatTripDateRange } from '../utils/format';
import { ItineraryBoard } from '../features/planner/ItineraryBoard';
import { DestinationMap } from '../features/map/DestinationMap';

export function TripPlannerPage() {
  const {
    language,
    t,
    trips,
    createTrip,
    updateTripMeta,
    deleteTrip,
    addDestinationToTrip,
    notify,
  } = useGuzo();

  const [selectedTripId, setSelectedTripId] = useState<string>(trips[0]?.id ?? '');
  const [createOpen, setCreateOpen] = useState(false);
  const [editingMeta, setEditingMeta] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [titleInput, setTitleInput] = useState('');
  const [primaryDestId, setPrimaryDestId] = useState('lalibela');
  const [startDate, setStartDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(() => {
    const end = new Date();
    end.setDate(end.getDate() + 4);
    return format(end, 'yyyy-MM-dd');
  });
  const [notesInput, setNotesInput] = useState('');

  const [addDestId, setAddDestId] = useState('gondar');

  const activeTrip = useMemo(
    () => trips.find((item) => item.id === selectedTripId) ?? trips[0] ?? null,
    [trips, selectedTripId]
  );

  const [editTitle, setEditTitle] = useState('');
  const [editStart, setEditStart] = useState('');
  const [editEnd, setEditEnd] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const openEditMeta = () => {
    if (!activeTrip) return;
    setEditTitle(activeTrip.title);
    setEditStart(activeTrip.startDate);
    setEditEnd(activeTrip.endDate);
    setEditNotes(activeTrip.notes);
    setEditingMeta(true);
  };

  const handleCreateTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) return;
    const created = createTrip({
      title: titleInput.trim(),
      destinationIds: primaryDestId ? [primaryDestId] : [],
      startDate,
      endDate,
      notes: notesInput,
    });
    setSelectedTripId(created.id);
    setTitleInput('');
    setNotesInput('');
    setCreateOpen(false);
  };

  const handleSaveMeta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrip || !editTitle.trim()) return;
    updateTripMeta(activeTrip.id, {
      title: editTitle.trim(),
      startDate: editStart,
      endDate: editEnd,
      notes: editNotes,
    });
    setEditingMeta(false);
    notify(t.toasts.tripUpdated, undefined, 'success');
  };

  const linkedDestinations = useMemo(() => {
    if (!activeTrip) return [];
    return activeTrip.destinationIds
      .map((id) => getDestinationById(id))
      .filter((d): d is Destination => Boolean(d));
  }, [activeTrip]);

  const unlinkedDestinations = useMemo(() => {
    if (!activeTrip) return DESTINATIONS;
    return DESTINATIONS.filter((d) => !activeTrip.destinationIds.includes(d.id));
  }, [activeTrip]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
        <div>
          <p className="text-xs font-medium text-[#C25E3A] dark:text-[#E59272]">
            {t.planner.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-tight mt-1">
            {t.planner.heading}
          </h1>
          <p className="mt-2 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-2xl">
            {t.planner.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreateOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#1A362B] px-5 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          {createOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {createOpen ? t.planner.closeForm : t.planner.createNew}
        </button>
      </div>

      {/* Create New Trip Panel */}
      {createOpen && (
        <form
          onSubmit={handleCreateTrip}
          className="mt-8 rounded-3xl border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 bg-[#F1EBE1]/65 dark:bg-[#18201B] p-6 sm:p-8 space-y-5"
        >
          <h2 className="font-display text-2xl font-medium">{t.planner.newTripHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-2">
              <label htmlFor="trip-title" className="block text-xs font-semibold mb-1.5">
                {t.planner.tripTitle}
              </label>
              <input
                id="trip-title"
                type="text"
                required
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder={t.planner.tripTitlePlaceholder}
                className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
              />
            </div>

            <div>
              <label htmlFor="trip-primary-dest" className="block text-xs font-semibold mb-1.5">
                {t.planner.startingDest}
              </label>
              <select
                id="trip-primary-dest"
                value={primaryDestId}
                onChange={(e) => setPrimaryDestId(e.target.value)}
                className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {getLocalizedDestField(d, language, 'name')},{' '}
                    {getLocalizedDestField(d, language, 'region')}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="trip-start-date" className="block text-xs font-semibold mb-1.5">
                  {t.planner.start}
                </label>
                <input
                  id="trip-start-date"
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-2.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                />
              </div>
              <div>
                <label htmlFor="trip-end-date" className="block text-xs font-semibold mb-1.5">
                  {t.planner.end}
                </label>
                <input
                  id="trip-end-date"
                  type="date"
                  required
                  min={startDate}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-2.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="trip-notes" className="block text-xs font-semibold mb-1.5">
              {t.planner.notesOptional}
            </label>
            <textarea
              id="trip-notes"
              rows={2}
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
              placeholder={t.planner.notesPlaceholder}
              className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
            />
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-xl px-4 py-2 text-xs font-medium hover:underline"
            >
              {t.planner.cancel}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#1A362B] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
            >
              {t.planner.createTripBtn} ({calculateTripDaysCount(startDate, endDate)} {t.planner.days})
            </button>
          </div>
        </form>
      )}

      {trips.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/45 dark:bg-[#18201B] p-12 text-center">
          <p className="font-display text-2xl font-medium">{t.planner.emptyHeading}</p>
          <p className="mt-2 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-md mx-auto">
            {t.planner.emptyBody}
          </p>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1A362B] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
          >
            <Plus className="h-4 w-4" />
            {t.planner.createFirst}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/45 dark:bg-[#18201B] p-5 space-y-3">
              <p className="text-xs font-semibold">
                {t.planner.yourTrips} ({trips.length})
              </p>
              <div className="space-y-2">
                {trips.map((trip) => {
                  const isActive = activeTrip?.id === trip.id;
                  const daysCount = calculateTripDaysCount(trip.startDate, trip.endDate);
                  return (
                    <button
                      key={trip.id}
                      type="button"
                      onClick={() => {
                        setSelectedTripId(trip.id);
                        setEditingMeta(false);
                        setConfirmDeleteId(null);
                      }}
                      className={`w-full text-left rounded-2xl border px-4 py-3 transition-colors ${
                        isActive
                          ? 'border-[#1A362B] bg-[#1A362B] text-[#FAF7F2] dark:border-[#C25E3A] dark:bg-[#C25E3A]'
                          : 'border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#111613] hover:border-[#C25E3A]'
                      }`}
                    >
                      <p className="font-display text-base font-medium truncate">{trip.title}</p>
                      <p
                        className={`text-xs mt-0.5 tabular-nums ${
                          isActive ? 'text-white/80' : 'text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60'
                        }`}
                      >
                        {formatTripDateRange(trip.startDate, trip.endDate, language)} · {daysCount}{' '}
                        {t.planner.days}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {linkedDestinations.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-semibold">{t.planner.routeMap}</p>
                <DestinationMap
                  destinations={linkedDestinations}
                  selectedId={linkedDestinations[0]?.id}
                  heightClass="h-[280px]"
                />
              </div>
            )}
          </aside>

          {/* Right Workspace */}
          {activeTrip && (
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] p-6">
                {editingMeta ? (
                  <form onSubmit={handleSaveMeta} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold mb-1">
                          {t.planner.tripTitle}
                        </label>
                        <input
                          type="text"
                          required
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-[#FAF7F2] dark:bg-[#111613] px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          {t.modal.startDate}
                        </label>
                        <input
                          type="date"
                          required
                          value={editStart}
                          onChange={(e) => setEditStart(e.target.value)}
                          className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-[#FAF7F2] dark:bg-[#111613] px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          {t.modal.endDate}
                        </label>
                        <input
                          type="date"
                          required
                          min={editStart}
                          value={editEnd}
                          onChange={(e) => setEditEnd(e.target.value)}
                          className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-[#FAF7F2] dark:bg-[#111613] px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold mb-1">
                          {t.planner.notesOptional}
                        </label>
                        <textarea
                          rows={2}
                          value={editNotes}
                          onChange={(e) => setEditNotes(e.target.value)}
                          className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-[#FAF7F2] dark:bg-[#111613] px-3.5 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingMeta(false)}
                        className="px-3.5 py-1.5 text-xs font-medium hover:underline"
                      >
                        {t.planner.cancel}
                      </button>
                      <button
                        type="submit"
                        className="rounded-xl bg-[#1A362B] px-4 py-2 text-xs font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
                      >
                        {t.planner.saveChanges}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#C25E3A] font-medium flex items-center gap-1.5 tabular-nums">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatTripDateRange(activeTrip.startDate, activeTrip.endDate, language)} ·{' '}
                          {calculateTripDaysCount(activeTrip.startDate, activeTrip.endDate)}{' '}
                          {t.planner.days}
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">
                          {activeTrip.title}
                        </h2>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={openEditMeta}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 px-3 py-1.5 text-xs font-medium hover:border-[#C25E3A]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          {t.planner.editTrip}
                        </button>
                        {confirmDeleteId === activeTrip.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                deleteTrip(activeTrip.id);
                                setConfirmDeleteId(null);
                              }}
                              className="rounded-xl bg-[#C25E3A] px-3 py-1.5 text-xs font-medium text-white"
                            >
                              {t.planner.confirmDelete}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-xl px-2.5 py-1.5 text-xs"
                            >
                              {t.planner.cancel}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(activeTrip.id)}
                            aria-label={t.planner.confirmDelete}
                            className="p-2 rounded-xl border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 text-[#C25E3A] hover:bg-[#C25E3A]/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {activeTrip.notes && (
                      <p className="mt-3 text-sm text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 leading-relaxed">
                        {activeTrip.notes}
                      </p>
                    )}

                    <div className="mt-5 pt-5 border-t border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                        <span className="font-semibold text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70">
                          {t.planner.stops}
                        </span>
                        {linkedDestinations.length === 0 ? (
                          <span className="text-[#1C1E1C]/50 dark:text-[#F4EFE6]/50">
                            {t.planner.noStops}
                          </span>
                        ) : (
                          linkedDestinations.map((dest) => (
                            <span
                              key={dest.id}
                              className="inline-flex items-center gap-1.5 font-medium"
                            >
                              <MapPin className="h-3 w-3 text-[#C25E3A]" />
                              <Link
                                to={`/destinations/${dest.slug}`}
                                className="hover:text-[#C25E3A] transition-colors"
                              >
                                {getLocalizedDestField(dest, language, 'name')}
                              </Link>
                            </span>
                          ))
                        )}
                      </div>

                      {unlinkedDestinations.length > 0 && (
                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={addDestId}
                            onChange={(e) => setAddDestId(e.target.value)}
                            aria-label={t.planner.addStop}
                            className="rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-[#FAF7F2] dark:bg-[#111613] px-3 py-1.5 text-xs"
                          >
                            {unlinkedDestinations.map((d) => (
                              <option key={d.id} value={d.id}>
                                {getLocalizedDestField(d, language, 'name')}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => addDestinationToTrip(activeTrip.id, addDestId)}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 px-3 py-1.5 text-xs font-medium hover:border-[#C25E3A] whitespace-nowrap"
                          >
                            <Plus className="h-3.5 w-3.5 text-[#C25E3A]" />
                            {t.planner.addStop}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <ItineraryBoard trip={activeTrip} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
