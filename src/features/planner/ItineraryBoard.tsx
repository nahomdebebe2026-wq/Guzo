import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Clock,
  GripVertical,
  Plus,
  StickyNote,
  Trash2,
} from 'lucide-react';
import { DESTINATIONS, getDestinationById, getLocalizedDestField } from '../../data/destinations';
import { useGuzo } from '../../hooks/useGuzoStore';
import { translateTimeSlot } from '../../i18n/translations';
import { Trip, TripActivity } from '../../types/travel';

interface ItineraryBoardProps {
  trip: Trip;
}

export function ItineraryBoard({ trip }: ItineraryBoardProps) {
  const {
    language,
    t,
    addActivityToTrip,
    updateActivity,
    removeActivity,
    moveActivity,
    reorderDayActivity,
  } = useGuzo();

  const [viewLayout, setViewLayout] = useState<'board' | 'timeline'>('board');
  const [addingToDay, setAddingToDay] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newTimeSlot, setNewTimeSlot] = useState<TripActivity['timeSlot']>('Morning');
  const [newDuration, setNewDuration] = useState(() => (language === 'am' ? '2 ሰዓት' : '2 hours'));
  const [newDestId, setNewDestId] = useState<string>(trip.destinationIds[0] ?? 'lalibela');
  const [newNotes, setNewNotes] = useState('');

  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const [dragState, setDragState] = useState<{
    activityId: string;
    fromDay: number;
  } | null>(null);
  const [dropTargetDay, setDropTargetDay] = useState<number | null>(null);

  const tripDestinations = trip.destinationIds
    .map((id) => getDestinationById(id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const availableDestinations = tripDestinations.length > 0 ? tripDestinations : DESTINATIONS;

  const handleAddActivity = (e: React.FormEvent, dayNumber: number) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const dest = getDestinationById(newDestId);
    addActivityToTrip(trip.id, dayNumber, {
      title: newTitle.trim(),
      destinationId: dest?.id ?? '',
      destinationName: dest
        ? getLocalizedDestField(dest, language, 'name')
        : language === 'am'
        ? 'የግል መዳረሻ'
        : 'Custom stop',
      timeSlot: newTimeSlot,
      duration: newDuration.trim() || (language === 'am' ? '2 ሰዓት' : '2 hours'),
      notes: newNotes.trim(),
    });
    setNewTitle('');
    setNewNotes('');
    setAddingToDay(null);
  };

  const handleQuickAddSuggestion = (
    dayNumber: number,
    title: string,
    destinationId: string,
    destinationName: string,
    duration: string,
    notes: string
  ) => {
    addActivityToTrip(trip.id, dayNumber, {
      title,
      destinationId,
      destinationName,
      timeSlot: 'Morning',
      duration,
      notes,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-medium">{t.planner.itineraryHeading}</h2>
          <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 mt-0.5">
            {t.planner.itinerarySub}
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-2xl bg-[#F1EBE1] dark:bg-[#18201B] p-1 border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
          <button
            type="button"
            onClick={() => setViewLayout('board')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              viewLayout === 'board'
                ? 'bg-white dark:bg-[#26312B] text-[#1C1E1C] dark:text-[#F4EFE6] shadow-xs'
                : 'text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65'
            }`}
          >
            {t.planner.dayCards}
          </button>
          <button
            type="button"
            onClick={() => setViewLayout('timeline')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              viewLayout === 'timeline'
                ? 'bg-white dark:bg-[#26312B] text-[#1C1E1C] dark:text-[#F4EFE6] shadow-xs'
                : 'text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65'
            }`}
          >
            {t.planner.timeline}
          </button>
        </div>
      </div>

      {viewLayout === 'timeline' ? (
        <div className="rounded-3xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B] p-6 sm:p-8 space-y-8">
          {trip.days.map((day) => (
            <div
              key={day.dayNumber}
              className="relative pl-8 pb-6 border-b border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 last:border-b-0 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#1A362B] dark:bg-[#C25E3A] text-[11px] font-mono text-white tabular-nums"
              >
                {day.dayNumber}
              </span>
              <h3 className="font-display text-lg font-medium">
                {t.planner.day} {day.dayNumber} · {day.title}
              </h3>
              {day.activities.length === 0 ? (
                <p className="mt-2 text-xs text-[#1C1E1C]/55 dark:text-[#F4EFE6]/55">
                  {t.planner.openDay}
                </p>
              ) : (
                <div className="mt-3 space-y-2.5">
                  {day.activities.map((act) => (
                    <div
                      key={act.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl bg-[#FAF7F2] dark:bg-[#111613] border border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 px-4 py-3"
                    >
                      <div>
                        <p className="text-xs text-[#C25E3A] font-medium tabular-nums">
                          {translateTimeSlot(act.timeSlot, language)} · {act.duration} ·{' '}
                          {act.destinationName}
                        </p>
                        <p className="text-sm font-medium mt-0.5">{act.title}</p>
                        {act.notes && (
                          <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 mt-1">
                            {act.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          {trip.days.map((day) => {
            const isDropActive = dropTargetDay === day.dayNumber;
            return (
              <section
                key={day.dayNumber}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (dropTargetDay !== day.dayNumber) {
                    setDropTargetDay(day.dayNumber);
                  }
                }}
                onDragLeave={() => {
                  if (dropTargetDay === day.dayNumber) {
                    setDropTargetDay(null);
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragState) {
                    moveActivity(trip.id, dragState.fromDay, day.dayNumber, dragState.activityId);
                  }
                  setDragState(null);
                  setDropTargetDay(null);
                }}
                className={`rounded-3xl border p-5 sm:p-6 transition-colors ${
                  isDropActive
                    ? 'border-[#C25E3A] bg-[#C25E3A]/6 dark:bg-[#C25E3A]/10'
                    : 'border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-white dark:bg-[#18201B]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <p className="text-xs font-mono text-[#C25E3A] tabular-nums">
                      {t.planner.day} {String(day.dayNumber).padStart(2, '0')}
                    </p>
                    <h3 className="font-display text-xl font-medium">{day.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setAddingToDay(addingToDay === day.dayNumber ? null : day.dayNumber)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 px-3.5 py-2 text-xs font-medium hover:border-[#C25E3A] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#C25E3A]" />
                    {t.planner.addActivity}
                  </button>
                </div>

                {day.activities.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 px-4 py-6 text-center text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60">
                    {t.planner.dropHint}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {day.activities.map((activity, idx) => (
                      <div
                        key={activity.id}
                        draggable
                        onDragStart={() =>
                          setDragState({ activityId: activity.id, fromDay: day.dayNumber })
                        }
                        onDragEnd={() => {
                          setDragState(null);
                          setDropTargetDay(null);
                        }}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (dragState && dragState.activityId !== activity.id) {
                            moveActivity(
                              trip.id,
                              dragState.fromDay,
                              day.dayNumber,
                              dragState.activityId,
                              idx
                            );
                          }
                          setDragState(null);
                          setDropTargetDay(null);
                        }}
                        className="group rounded-2xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#FAF7F2] dark:bg-[#111613] p-4 transition-colors hover:border-[#C25E3A]/50"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              aria-hidden="true"
                              className="mt-1 cursor-grab text-[#1C1E1C]/35 dark:text-[#F4EFE6]/35 group-hover:text-[#C25E3A]"
                            >
                              <GripVertical className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 flex flex-wrap items-center gap-1.5 tabular-nums">
                                <span className="font-medium text-[#C25E3A]">
                                  {translateTimeSlot(activity.timeSlot, language)}
                                </span>
                                <span>·</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {activity.duration}
                                </span>
                                <span>·</span>
                                <span>{activity.destinationName}</span>
                              </p>
                              <p className="text-sm sm:text-base font-medium mt-0.5">
                                {activity.title}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() =>
                                reorderDayActivity(trip.id, day.dayNumber, activity.id, 'up')
                              }
                              aria-label="Move activity up"
                              className="p-1.5 rounded-lg hover:bg-[#F1EBE1] dark:hover:bg-white/10 disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === day.activities.length - 1}
                              onClick={() =>
                                reorderDayActivity(trip.id, day.dayNumber, activity.id, 'down')
                              }
                              aria-label="Move activity down"
                              className="p-1.5 rounded-lg hover:bg-[#F1EBE1] dark:hover:bg-white/10 disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (editingNoteId === activity.id) {
                                  setEditingNoteId(null);
                                } else {
                                  setEditingNoteId(activity.id);
                                  setNoteDraft(activity.notes);
                                }
                              }}
                              aria-label="Edit notes"
                              className="p-1.5 rounded-lg hover:bg-[#F1EBE1] dark:hover:bg-white/10"
                            >
                              <StickyNote className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                removeActivity(trip.id, day.dayNumber, activity.id)
                              }
                              aria-label="Remove activity"
                              className="p-1.5 rounded-lg text-[#C25E3A] hover:bg-[#C25E3A]/10"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {editingNoteId === activity.id ? (
                          <div className="mt-3 pl-7 space-y-2">
                            <textarea
                              rows={2}
                              value={noteDraft}
                              onChange={(e) => setNoteDraft(e.target.value)}
                              placeholder={t.planner.optionalNotes}
                              className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  updateActivity(trip.id, day.dayNumber, activity.id, {
                                    notes: noteDraft,
                                  });
                                  setEditingNoteId(null);
                                }}
                                className="rounded-lg bg-[#1A362B] px-3 py-1.5 text-xs font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
                              >
                                {t.planner.saveNote}
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingNoteId(null)}
                                className="rounded-lg px-3 py-1.5 text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 hover:underline"
                              >
                                {t.planner.cancel}
                              </button>
                            </div>
                          </div>
                        ) : (
                          activity.notes && (
                            <p className="mt-2 pl-7 text-xs text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 leading-relaxed">
                              {activity.notes}
                            </p>
                          )
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {addingToDay === day.dayNumber && (
                  <form
                    onSubmit={(e) => handleAddActivity(e, day.dayNumber)}
                    className="mt-4 rounded-2xl border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 bg-[#F1EBE1]/55 dark:bg-[#111613] p-4 space-y-3"
                  >
                    <p className="text-xs font-semibold">
                      {t.planner.addActivityToDay} {day.dayNumber}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder={t.planner.activityTitlePlaceholder}
                        className="rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                      />
                      <select
                        value={newDestId}
                        onChange={(e) => setNewDestId(e.target.value)}
                        aria-label={t.planner.startingDest}
                        className="rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                      >
                        {availableDestinations.map((d) => (
                          <option key={d.id} value={d.id}>
                            {getLocalizedDestField(d, language, 'name')},{' '}
                            {getLocalizedDestField(d, language, 'region')}
                          </option>
                        ))}
                      </select>
                      <select
                        value={newTimeSlot}
                        onChange={(e) =>
                          setNewTimeSlot(e.target.value as TripActivity['timeSlot'])
                        }
                        aria-label="Time of day"
                        className="rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                      >
                        {(['Morning', 'Afternoon', 'Evening', 'Flexible'] as const).map((slot) => (
                          <option key={slot} value={slot}>
                            {translateTimeSlot(slot, language)}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={newDuration}
                        onChange={(e) => setNewDuration(e.target.value)}
                        placeholder={t.planner.durationPlaceholder}
                        className="rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                      />
                    </div>
                    <input
                      type="text"
                      value={newNotes}
                      onChange={(e) => setNewNotes(e.target.value)}
                      placeholder={t.planner.optionalNotes}
                      className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                    />

                    {tripDestinations.length > 0 && (
                      <div className="pt-1">
                        <p className="text-[11px] text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60 mb-1.5">
                          {t.planner.quickAddLabel}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {tripDestinations
                            .flatMap((d) =>
                              d.experiences.map((exp) => ({
                                ...exp,
                                destName: getLocalizedDestField(d, language, 'name'),
                              }))
                            )
                            .slice(0, 4)
                            .map((exp) => {
                              const expTitle = language === 'am' ? exp.titleAm : exp.title;
                              const expDuration = language === 'am' ? exp.durationAm : exp.duration;
                              const expSummary = language === 'am' ? exp.summaryAm : exp.summary;
                              return (
                                <button
                                  key={exp.id}
                                  type="button"
                                  onClick={() => {
                                    handleQuickAddSuggestion(
                                      day.dayNumber,
                                      expTitle,
                                      exp.destinationId,
                                      exp.destName,
                                      expDuration,
                                      expSummary
                                    );
                                    setAddingToDay(null);
                                  }}
                                  className="rounded-lg border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#18201B] px-2.5 py-1 text-[11px] hover:border-[#C25E3A] transition-colors"
                                >
                                  + {expTitle}
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setAddingToDay(null)}
                        className="rounded-xl px-3.5 py-1.5 text-xs font-medium hover:underline"
                      >
                        {t.planner.cancel}
                      </button>
                      <button
                        type="submit"
                        className="rounded-xl bg-[#1A362B] px-4 py-1.5 text-xs font-medium text-[#FAF7F2] dark:bg-[#C25E3A]"
                      >
                        {t.planner.addActivity}
                      </button>
                    </div>
                  </form>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
