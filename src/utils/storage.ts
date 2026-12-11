import { Trip, UserProfile } from '../types/travel';

const STORAGE_KEYS = {
  TRIPS: 'guzo_trips_v1',
  SAVED_DESTINATIONS: 'guzo_saved_destinations_v1',
  SAVED_EXPERIENCES: 'guzo_saved_experiences_v1',
  RECENTLY_VIEWED: 'guzo_recently_viewed_v1',
  RECENT_SEARCHES: 'guzo_recent_searches_v1',
  PROFILE: 'guzo_profile_v1',
  NEWSLETTER: 'guzo_newsletter_v1',
} as const;

export const DEFAULT_PROFILE: UserProfile = {
  displayName: 'Abebe',
  phone: '+251 993 253 633',
  avatarUrl: '',
  preferredCategories: ['Historical locations', 'Mountains', 'City experiences'],
  theme: 'light',
  language: 'en',
  isDemoActive: true,
};

export const DEFAULT_TRIPS: Trip[] = [
  {
    id: 'trip-ethiopia-highlands',
    title: 'Addis Ababa, Lalibela & Lake Tana Circuit',
    destinationIds: ['addis-ababa', 'lalibela', 'bahir-dar'],
    startDate: '2027-01-14',
    endDate: '2027-01-20',
    notes:
      '7-day Ethiopian itinerary linking Entoto & Unity Park in Addis Ababa with Lalibela rock-hewn churches and Lake Tana.',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z',
    days: [
      {
        dayNumber: 1,
        title: 'Addis Ababa — Entoto, Arat Kilo & Bole',
        activities: [
          {
            id: 'act-demo-1',
            title: 'Entoto Park morning eucalyptus walk & city overlook',
            destinationId: 'addis-ababa',
            destinationName: 'Addis Ababa',
            timeSlot: 'Morning',
            duration: '3 hours',
            notes: 'Pace gently at 2,355m elevation; enjoy roasted highland coffee at the overlook.',
          },
          {
            id: 'act-demo-2',
            title: 'Arat Kilo visit: National Museum & Unity Park, evening dinner in Bole',
            destinationId: 'addis-ababa',
            destinationName: 'Addis Ababa',
            timeSlot: 'Afternoon',
            duration: '3.5 hours',
            notes: 'Estimated ~1,500–3,000 ETB for entry & traditional dining.',
          },
        ],
      },
      {
        dayNumber: 2,
        title: 'Lalibela Rock-Hewn Churches',
        activities: [
          {
            id: 'act-demo-3',
            title: 'Dawn walk through Bete Giyorgis & Northern stone cluster',
            destinationId: 'lalibela',
            destinationName: 'Lalibela',
            timeSlot: 'Morning',
            duration: '3 hours',
            notes: 'Bring slip-on shoes for entering stone sanctuaries.',
          },
          {
            id: 'act-demo-4',
            title: 'Asheten Maryam ridge trail & jebena coffee ceremony',
            destinationId: 'lalibela',
            destinationName: 'Lalibela',
            timeSlot: 'Afternoon',
            duration: '3 hours',
            notes: 'Carry 2L water and a warm layer for sunset.',
          },
        ],
      },
      {
        dayNumber: 3,
        title: 'Bahir Dar & Lake Tana',
        activities: [
          {
            id: 'act-demo-5',
            title: 'Morning boat crossing to Zege Peninsula & Ura Kidane Mehret',
            destinationId: 'bahir-dar',
            destinationName: 'Bahir Dar & Lake Tana',
            timeSlot: 'Morning',
            duration: '4 hours',
            notes: 'Calmest lake waters before noon.',
          },
        ],
      },
      {
        dayNumber: 4,
        title: 'Tis Abay (Blue Nile Falls)',
        activities: [
          {
            id: 'act-demo-6',
            title: 'Blue Nile Falls & historic stone bridge river walk',
            destinationId: 'bahir-dar',
            destinationName: 'Bahir Dar & Lake Tana',
            timeSlot: 'Afternoon',
            duration: '3.5 hours',
            notes: 'Sturdy trail shoes recommended near spray viewpoints.',
          },
        ],
      },
    ],
  },
];

export const DEFAULT_SAVED_DESTINATIONS = ['addis-ababa', 'lalibela', 'simien-mountains'];
export const DEFAULT_SAVED_EXPERIENCES = ['exp-addis-2', 'exp-lalibela-1'];
export const DEFAULT_RECENTLY_VIEWED = ['addis-ababa', 'lalibela', 'harar', 'hawassa'];
export const DEFAULT_RECENT_SEARCHES = ['Bole', 'Lalibela', 'Kezira', 'Hawassa'];

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function clearGuzoStorage(): void {
  Object.values(STORAGE_KEYS).forEach((key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  });
}

export { STORAGE_KEYS };
