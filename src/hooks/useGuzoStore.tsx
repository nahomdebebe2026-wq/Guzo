import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getDestinationById, getLocalizedDestField } from '../data/destinations';
import { TRANSLATIONS } from '../i18n/translations';
import {
  Language,
  ToastMessage,
  TravelCategory,
  Trip,
  TripActivity,
  TripDay,
  UserProfile,
} from '../types/travel';
import { calculateTripDaysCount } from '../utils/format';
import {
  clearGuzoStorage,
  DEFAULT_PROFILE,
  DEFAULT_RECENT_SEARCHES,
  DEFAULT_RECENTLY_VIEWED,
  DEFAULT_SAVED_DESTINATIONS,
  DEFAULT_SAVED_EXPERIENCES,
  DEFAULT_TRIPS,
  readStorage,
  STORAGE_KEYS,
  writeStorage,
} from '../utils/storage';

interface GuzoContextValue {
  trips: Trip[];
  savedDestinationIds: string[];
  savedExperienceIds: string[];
  recentlyViewedIds: string[];
  recentSearches: string[];
  profile: UserProfile;
  language: Language;
  t: (typeof TRANSLATIONS)['en'];
  toasts: ToastMessage[];
  newsletterEmail: string | null;
  notify: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  toggleSavedDestination: (destinationId: string) => void;
  isDestinationSaved: (destinationId: string) => boolean;
  toggleSavedExperience: (experienceId: string) => void;
  isExperienceSaved: (experienceId: string) => boolean;
  recordDestinationView: (destinationId: string) => void;
  recordSearchQuery: (query: string) => void;
  createTrip: (input: {
    title: string;
    destinationIds: string[];
    startDate: string;
    endDate: string;
    notes?: string;
  }) => Trip;
  updateTripMeta: (
    tripId: string,
    updates: Partial<Pick<Trip, 'title' | 'startDate' | 'endDate' | 'notes' | 'destinationIds'>>
  ) => void;
  deleteTrip: (tripId: string) => void;
  addDestinationToTrip: (tripId: string, destinationId: string) => void;
  addActivityToTrip: (
    tripId: string,
    dayNumber: number,
    activity: Omit<TripActivity, 'id'>
  ) => void;
  updateActivity: (
    tripId: string,
    dayNumber: number,
    activityId: string,
    updates: Partial<TripActivity>
  ) => void;
  removeActivity: (tripId: string, dayNumber: number, activityId: string) => void;
  moveActivity: (
    tripId: string,
    fromDay: number,
    toDay: number,
    activityId: string,
    targetIndex?: number
  ) => void;
  reorderDayActivity: (
    tripId: string,
    dayNumber: number,
    activityId: string,
    direction: 'up' | 'down'
  ) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  toggleTheme: () => void;
  setLanguage: (lang: Language) => void;
  togglePreferredCategory: (category: TravelCategory) => void;
  subscribeNewsletter: (email: string) => void;
  resetAllData: () => void;
}

const GuzoContext = createContext<GuzoContextValue | null>(null);

function buildDaysArray(
  count: number,
  existingDays: TripDay[] = [],
  lang: Language = 'en'
): TripDay[] {
  return Array.from({ length: count }, (_, idx) => {
    const dayNumber = idx + 1;
    const prev = existingDays.find((d) => d.dayNumber === dayNumber);
    return (
      prev ?? {
        dayNumber,
        title: lang === 'am' ? `ቀን ${dayNumber}` : `Day ${dayNumber}`,
        activities: [],
      }
    );
  });
}

export function GuzoProvider({ children }: { children: React.ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>(() => {
    const stored = readStorage<Trip[]>(STORAGE_KEYS.TRIPS, DEFAULT_TRIPS);
    return stored.map((trip) => {
      if (trip.id !== 'trip-ethiopia-highlands') return trip;
      return {
        ...trip,
        notes: trip.notes.startsWith('Demonstrative 7-day')
          ? DEFAULT_TRIPS[0].notes
          : trip.notes,
        days: trip.days.map((day) => ({
          ...day,
          activities: day.activities.map((act) =>
            act.notes.startsWith('Demo estimate')
              ? { ...act, notes: 'Estimated ~1,500–3,000 ETB for entry & traditional dining.' }
              : act
          ),
        })),
      };
    });
  });
  const [savedDestinationIds, setSavedDestinationIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.SAVED_DESTINATIONS, DEFAULT_SAVED_DESTINATIONS)
  );
  const [savedExperienceIds, setSavedExperienceIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.SAVED_EXPERIENCES, DEFAULT_SAVED_EXPERIENCES)
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.RECENTLY_VIEWED, DEFAULT_RECENTLY_VIEWED)
  );
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.RECENT_SEARCHES, DEFAULT_RECENT_SEARCHES)
  );
  const [profile, setProfile] = useState<UserProfile>(() => {
    const stored = readStorage<UserProfile>(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE);
    if (stored.phone === '+251 911 234 567' || !stored.phone) {
      return { ...stored, phone: DEFAULT_PROFILE.phone };
    }
    return stored;
  });
  const [newsletterEmail, setNewsletterEmail] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.NEWSLETTER, null)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const language: Language = profile.language === 'am' ? 'am' : 'en';
  const t = TRANSLATIONS[language];

  useEffect(() => {
    writeStorage(STORAGE_KEYS.TRIPS, trips);
  }, [trips]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.SAVED_DESTINATIONS, savedDestinationIds);
  }, [savedDestinationIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.SAVED_EXPERIENCES, savedExperienceIds);
  }, [savedExperienceIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.RECENTLY_VIEWED, recentlyViewedIds);
  }, [recentlyViewedIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.RECENT_SEARCHES, recentSearches);
  }, [recentSearches]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PROFILE, profile);
    const root = document.documentElement;
    if (profile.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = language;
  }, [profile, language]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (title: string, description?: string, tone: ToastMessage['tone'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const toggleSavedDestination = useCallback(
    (destinationId: string) => {
      const dest = getDestinationById(destinationId);
      setSavedDestinationIds((prev) => {
        const exists = prev.includes(destinationId);
        const next = exists ? prev.filter((id) => id !== destinationId) : [destinationId, ...prev];
        const label = dest
          ? `${getLocalizedDestField(dest, language, 'name')}, ${getLocalizedDestField(dest, language, 'region')}`
          : undefined;
        notify(
          exists ? t.toasts.removedDest : t.toasts.savedDest,
          label,
          exists ? 'info' : 'success'
        );
        return next;
      });
    },
    [notify, language, t]
  );

  const isDestinationSaved = useCallback(
    (destinationId: string) => savedDestinationIds.includes(destinationId),
    [savedDestinationIds]
  );

  const toggleSavedExperience = useCallback(
    (experienceId: string) => {
      setSavedExperienceIds((prev) => {
        const exists = prev.includes(experienceId);
        const next = exists ? prev.filter((id) => id !== experienceId) : [experienceId, ...prev];
        notify(
          exists ? t.toasts.removedExp : t.toasts.savedExp,
          undefined,
          exists ? 'info' : 'success'
        );
        return next;
      });
    },
    [notify, t]
  );

  const isExperienceSaved = useCallback(
    (experienceId: string) => savedExperienceIds.includes(experienceId),
    [savedExperienceIds]
  );

  const recordDestinationView = useCallback((destinationId: string) => {
    setRecentlyViewedIds((prev) =>
      [destinationId, ...prev.filter((id) => id !== destinationId)].slice(0, 8)
    );
  }, []);

  const recordSearchQuery = useCallback((query: string) => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    setRecentSearches((prev) =>
      [trimmed, ...prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(0, 6)
    );
  }, []);

  const createTrip = useCallback(
    (input: {
      title: string;
      destinationIds: string[];
      startDate: string;
      endDate: string;
      notes?: string;
    }) => {
      const dayCount = calculateTripDaysCount(input.startDate, input.endDate);
      const now = new Date().toISOString();
      const firstDest = input.destinationIds[0]
        ? getDestinationById(input.destinationIds[0])
        : undefined;
      const days = buildDaysArray(dayCount, [], language);

      if (firstDest && firstDest.experiences[0]) {
        const exp = firstDest.experiences[0];
        days[0] = {
          dayNumber: 1,
          title: getLocalizedDestField(firstDest, language, 'name'),
          activities: [
            {
              id: `act-${Date.now()}-1`,
              title: language === 'am' ? exp.titleAm : exp.title,
              destinationId: firstDest.id,
              destinationName: getLocalizedDestField(firstDest, language, 'name'),
              timeSlot: 'Morning',
              duration: language === 'am' ? exp.durationAm : exp.duration,
              notes: language === 'am' ? exp.summaryAm : exp.summary,
            },
          ],
        };
      }

      const newTrip: Trip = {
        id: `trip-${Date.now()}`,
        title: input.title.trim() || (language === 'am' ? 'አዲስ ጉዞ' : 'Ethiopian Journey'),
        destinationIds: input.destinationIds,
        startDate: input.startDate,
        endDate: input.endDate,
        notes: input.notes?.trim() ?? '',
        days,
        createdAt: now,
        updatedAt: now,
      };

      setTrips((prev) => [newTrip, ...prev]);
      notify(t.toasts.tripCreated, newTrip.title, 'success');
      return newTrip;
    },
    [notify, language, t]
  );

  const updateTripMeta = useCallback(
    (
      tripId: string,
      updates: Partial<Pick<Trip, 'title' | 'startDate' | 'endDate' | 'notes' | 'destinationIds'>>
    ) => {
      setTrips((prev) =>
        prev.map((trip) => {
          if (trip.id !== tripId) return trip;
          const nextStart = updates.startDate ?? trip.startDate;
          const nextEnd = updates.endDate ?? trip.endDate;
          const dayCount = calculateTripDaysCount(nextStart, nextEnd);
          return {
            ...trip,
            ...updates,
            days: buildDaysArray(dayCount, trip.days, language),
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [language]
  );

  const deleteTrip = useCallback(
    (tripId: string) => {
      setTrips((prev) => prev.filter((item) => item.id !== tripId));
      notify(t.toasts.tripRemoved, undefined, 'info');
    },
    [notify, t]
  );

  const addDestinationToTrip = useCallback(
    (tripId: string, destinationId: string) => {
      const dest = getDestinationById(destinationId);
      if (!dest) return;
      setTrips((prev) =>
        prev.map((trip) => {
          if (trip.id !== tripId) return trip;
          if (trip.destinationIds.includes(destinationId)) return trip;
          return {
            ...trip,
            destinationIds: [...trip.destinationIds, destinationId],
            updatedAt: new Date().toISOString(),
          };
        })
      );
      notify(
        t.toasts.destAddedToTrip,
        getLocalizedDestField(dest, language, 'name'),
        'success'
      );
    },
    [notify, language, t]
  );

  const addActivityToTrip = useCallback(
    (tripId: string, dayNumber: number, activity: Omit<TripActivity, 'id'>) => {
      const newActivity: TripActivity = {
        ...activity,
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      };
      setTrips((prev) =>
        prev.map((trip) => {
          if (trip.id !== tripId) return trip;
          const destIds =
            activity.destinationId && !trip.destinationIds.includes(activity.destinationId)
              ? [...trip.destinationIds, activity.destinationId]
              : trip.destinationIds;
          return {
            ...trip,
            destinationIds: destIds,
            days: trip.days.map((day) =>
              day.dayNumber === dayNumber
                ? { ...day, activities: [...day.activities, newActivity] }
                : day
            ),
            updatedAt: new Date().toISOString(),
          };
        })
      );
      notify(t.toasts.activityAdded, `${t.planner.day} ${dayNumber}`, 'success');
    },
    [notify, t]
  );

  const updateActivity = useCallback(
    (
      tripId: string,
      dayNumber: number,
      activityId: string,
      updates: Partial<TripActivity>
    ) => {
      setTrips((prev) =>
        prev.map((trip) => {
          if (trip.id !== tripId) return trip;
          return {
            ...trip,
            days: trip.days.map((day) =>
              day.dayNumber === dayNumber
                ? {
                    ...day,
                    activities: day.activities.map((act) =>
                      act.id === activityId ? { ...act, ...updates } : act
                    ),
                  }
                : day
            ),
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    []
  );

  const removeActivity = useCallback(
    (tripId: string, dayNumber: number, activityId: string) => {
      setTrips((prev) =>
        prev.map((trip) => {
          if (trip.id !== tripId) return trip;
          return {
            ...trip,
            days: trip.days.map((day) =>
              day.dayNumber === dayNumber
                ? {
                    ...day,
                    activities: day.activities.filter((act) => act.id !== activityId),
                  }
                : day
            ),
            updatedAt: new Date().toISOString(),
          };
        })
      );
      notify(t.toasts.activityRemoved, undefined, 'info');
    },
    [notify, t]
  );

  const moveActivity = useCallback(
    (
      tripId: string,
      fromDay: number,
      toDay: number,
      activityId: string,
      targetIndex?: number
    ) => {
      setTrips((prev) =>
        prev.map((trip) => {
          if (trip.id !== tripId) return trip;
          const sourceDay = trip.days.find((d) => d.dayNumber === fromDay);
          if (!sourceDay) return trip;
          const item = sourceDay.activities.find((a) => a.id === activityId);
          if (!item) return trip;

          const nextDays = trip.days.map((day) => {
            if (fromDay === toDay && day.dayNumber === fromDay) {
              const filtered = day.activities.filter((a) => a.id !== activityId);
              const insertAt =
                typeof targetIndex === 'number'
                  ? Math.max(0, Math.min(targetIndex, filtered.length))
                  : filtered.length;
              const updated = [...filtered];
              updated.splice(insertAt, 0, item);
              return { ...day, activities: updated };
            }
            if (day.dayNumber === fromDay) {
              return {
                ...day,
                activities: day.activities.filter((a) => a.id !== activityId),
              };
            }
            if (day.dayNumber === toDay) {
              const updated = [...day.activities];
              const insertAt =
                typeof targetIndex === 'number'
                  ? Math.max(0, Math.min(targetIndex, updated.length))
                  : updated.length;
              updated.splice(insertAt, 0, item);
              return { ...day, activities: updated };
            }
            return day;
          });

          return {
            ...trip,
            days: nextDays,
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    []
  );

  const reorderDayActivity = useCallback(
    (
      tripId: string,
      dayNumber: number,
      activityId: string,
      direction: 'up' | 'down'
    ) => {
      setTrips((prev) =>
        prev.map((trip) => {
          if (trip.id !== tripId) return trip;
          return {
            ...trip,
            days: trip.days.map((day) => {
              if (day.dayNumber !== dayNumber) return day;
              const idx = day.activities.findIndex((a) => a.id === activityId);
              if (idx < 0) return day;
              const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
              if (swapIdx < 0 || swapIdx >= day.activities.length) return day;
              const next = [...day.activities];
              [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
              return { ...day, activities: next };
            }),
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    []
  );

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProfile((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setProfile((prev) => ({ ...prev, language: lang }));
  }, []);

  const togglePreferredCategory = useCallback((category: TravelCategory) => {
    setProfile((prev) => {
      const exists = prev.preferredCategories.includes(category);
      const next = exists
        ? prev.preferredCategories.filter((c) => c !== category)
        : [...prev.preferredCategories, category];
      return { ...prev, preferredCategories: next };
    });
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string) => {
      writeStorage(STORAGE_KEYS.NEWSLETTER, email);
      setNewsletterEmail(email);
      notify(t.toasts.newsletterSuccess, email, 'success');
    },
    [notify, t]
  );

  const resetAllData = useCallback(() => {
    clearGuzoStorage();
    setTrips(DEFAULT_TRIPS);
    setSavedDestinationIds(DEFAULT_SAVED_DESTINATIONS);
    setSavedExperienceIds(DEFAULT_SAVED_EXPERIENCES);
    setRecentlyViewedIds(DEFAULT_RECENTLY_VIEWED);
    setRecentSearches(DEFAULT_RECENT_SEARCHES);
    setProfile(DEFAULT_PROFILE);
    setNewsletterEmail(null);
    notify(t.toasts.dataReset, undefined, 'info');
  }, [notify, t]);

  return (
    <GuzoContext.Provider
      value={{
        trips,
        savedDestinationIds,
        savedExperienceIds,
        recentlyViewedIds,
        recentSearches,
        profile,
        language,
        t,
        toasts,
        newsletterEmail,
        notify,
        dismissToast,
        toggleSavedDestination,
        isDestinationSaved,
        toggleSavedExperience,
        isExperienceSaved,
        recordDestinationView,
        recordSearchQuery,
        createTrip,
        updateTripMeta,
        deleteTrip,
        addDestinationToTrip,
        addActivityToTrip,
        updateActivity,
        removeActivity,
        moveActivity,
        reorderDayActivity,
        updateProfile,
        toggleTheme,
        setLanguage,
        togglePreferredCategory,
        subscribeNewsletter,
        resetAllData,
      }}
    >
      {children}
    </GuzoContext.Provider>
  );
}

export function useGuzo() {
  const ctx = useContext(GuzoContext);
  if (!ctx) {
    throw new Error('useGuzo must be used within a GuzoProvider');
  }
  return ctx;
}
