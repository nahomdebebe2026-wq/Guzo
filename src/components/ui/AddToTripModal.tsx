import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Plus, X } from 'lucide-react';
import { format } from 'date-fns';
import { getLocalizedDestField } from '../../data/destinations';
import { useGuzo } from '../../hooks/useGuzoStore';
import { Destination, ExperienceItem } from '../../types/travel';
import { formatTripDateRange } from '../../utils/format';

interface AddToTripModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: Destination;
  experience?: ExperienceItem;
}

export function AddToTripModal({
  isOpen,
  onClose,
  destination,
  experience,
}: AddToTripModalProps) {
  const { trips, language, t, addDestinationToTrip, addActivityToTrip, createTrip } = useGuzo();
  const destName = getLocalizedDestField(destination, language, 'name');
  const destRegion = getLocalizedDestField(destination, language, 'region');
  const expTitle = experience ? (language === 'am' ? experience.titleAm : experience.title) : '';

  const [selectedTripId, setSelectedTripId] = useState<string>(trips[0]?.id ?? 'new');
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [newTripTitle, setNewTripTitle] = useState(() =>
    language === 'am' ? `የ${destName} ጉዞ` : `${destName} Journey`
  );
  const [startDate, setStartDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(() => {
    const end = new Date();
    end.setDate(end.getDate() + Math.max(1, destination.estimatedDays - 1));
    return format(end, 'yyyy-MM-dd');
  });

  useEffect(() => {
    setNewTripTitle(language === 'am' ? `የ${destName} ጉዞ` : `${destName} Journey`);
  }, [destName, language]);

  const activeTrip = trips.find((item) => item.id === selectedTripId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedTripId === 'new' || trips.length === 0) {
      const created = createTrip({
        title: newTripTitle.trim() || (language === 'am' ? `የ${destName} ጉዞ` : `${destName} Journey`),
        destinationIds: [destination.id],
        startDate,
        endDate,
      });
      if (experience) {
        addActivityToTrip(created.id, 1, {
          title: expTitle,
          destinationId: destination.id,
          destinationName: destName,
          timeSlot: 'Morning',
          duration: language === 'am' ? experience.durationAm : experience.duration,
          notes: language === 'am' ? experience.summaryAm : experience.summary,
        });
      }
      onClose();
      return;
    }

    addDestinationToTrip(selectedTripId, destination.id);
    if (experience) {
      addActivityToTrip(selectedTripId, selectedDay, {
        title: expTitle,
        destinationId: destination.id,
        destinationName: destName,
        timeSlot: 'Morning',
        duration: language === 'am' ? experience.durationAm : experience.duration,
        notes: language === 'am' ? experience.summaryAm : experience.summary,
      });
    } else if (destination.experiences[0]) {
      const firstExp = destination.experiences[0];
      addActivityToTrip(selectedTripId, selectedDay, {
        title: language === 'am' ? firstExp.titleAm : firstExp.title,
        destinationId: destination.id,
        destinationName: destName,
        timeSlot: 'Morning',
        duration: language === 'am' ? firstExp.durationAm : firstExp.duration,
        notes: language === 'am' ? firstExp.summaryAm : firstExp.summary,
      });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.detail.addToPlanner}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-3xl bg-[#FAF7F2] dark:bg-[#18201B] border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-medium text-[#C25E3A]">{t.modal.kicker}</p>
                <h3 className="font-display text-xl font-medium text-[#1C1E1C] dark:text-[#F4EFE6] mt-0.5">
                  {experience ? expTitle : destName}
                </h3>
                <p className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 mt-1">
                  {destName} · {destRegion}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.modal.cancel}
                className="p-2 rounded-full hover:bg-[#1C1E1C]/8 dark:hover:bg-[#F4EFE6]/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {trips.length > 0 && (
                <div>
                  <label className="block text-xs font-medium text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 mb-2">
                    {t.modal.chooseTrip}
                  </label>
                  <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                    {trips.map((trip) => (
                      <label
                        key={trip.id}
                        className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 cursor-pointer transition-colors ${
                          selectedTripId === trip.id
                            ? 'border-[#1A362B] bg-[#1A362B]/6 dark:border-[#C25E3A] dark:bg-[#C25E3A]/10'
                            : 'border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:bg-[#F1EBE1]/60 dark:hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <input
                            type="radio"
                            name="tripSelection"
                            value={trip.id}
                            checked={selectedTripId === trip.id}
                            onChange={() => {
                              setSelectedTripId(trip.id);
                              setSelectedDay(1);
                            }}
                            className="accent-[#1A362B] dark:accent-[#C25E3A]"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{trip.title}</p>
                            <p className="text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60">
                              {formatTripDateRange(trip.startDate, trip.endDate, language)} ·{' '}
                              {trip.days.length} {t.planner.days}
                            </p>
                          </div>
                        </div>
                      </label>
                    ))}
                    <label
                      className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 cursor-pointer transition-colors ${
                        selectedTripId === 'new'
                          ? 'border-[#1A362B] bg-[#1A362B]/6 dark:border-[#C25E3A] dark:bg-[#C25E3A]/10'
                          : 'border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 hover:bg-[#F1EBE1]/60 dark:hover:bg-white/5'
                      }`}
                    >
                      <input
                        type="radio"
                        name="tripSelection"
                        value="new"
                        checked={selectedTripId === 'new'}
                        onChange={() => setSelectedTripId('new')}
                        className="accent-[#1A362B] dark:accent-[#C25E3A]"
                      />
                      <span className="text-sm font-medium flex items-center gap-1.5">
                        <Plus className="h-4 w-4 text-[#C25E3A]" />
                        {t.modal.createDemoTrip}
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {activeTrip && selectedTripId !== 'new' && (
                <div>
                  <label
                    htmlFor="modal-day-select"
                    className="block text-xs font-medium text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 mb-1.5"
                  >
                    {t.modal.assignDay}
                  </label>
                  <select
                    id="modal-day-select"
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                  >
                    {activeTrip.days.map((d) => (
                      <option key={d.dayNumber} value={d.dayNumber}>
                        {t.planner.day} {d.dayNumber} — {d.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {(selectedTripId === 'new' || trips.length === 0) && (
                <div className="space-y-3 pt-1">
                  <div>
                    <label
                      htmlFor="new-trip-title"
                      className="block text-xs font-medium text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 mb-1"
                    >
                      {t.modal.tripTitle}
                    </label>
                    <input
                      id="new-trip-title"
                      type="text"
                      required
                      value={newTripTitle}
                      onChange={(e) => setNewTripTitle(e.target.value)}
                      className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="new-trip-start"
                        className="block text-xs font-medium text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 mb-1"
                      >
                        {t.modal.startDate}
                      </label>
                      <input
                        id="new-trip-start"
                        type="date"
                        required
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="new-trip-end"
                        className="block text-xs font-medium text-[#1C1E1C]/75 dark:text-[#F4EFE6]/75 mb-1"
                      >
                        {t.modal.endDate}
                      </label>
                      <input
                        id="new-trip-end"
                        type="date"
                        required
                        min={startDate}
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white dark:bg-[#111613] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#C25E3A]"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 hover:bg-[#1C1E1C]/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
                >
                  {t.modal.cancel}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-xl bg-[#1A362B] text-[#FAF7F2] hover:bg-[#132820] dark:bg-[#C25E3A] dark:hover:bg-[#A94E2E] transition-colors whitespace-nowrap shrink-0"
                >
                  <Calendar className="h-4 w-4" />
                  {t.modal.saveToTrip}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
