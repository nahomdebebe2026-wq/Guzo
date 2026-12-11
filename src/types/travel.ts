export type Language = 'en' | 'am';

export type TravelCategory =
  | 'Adventure'
  | 'Nature'
  | 'Culture'
  | 'Lakes & Rift Valley'
  | 'Mountains'
  | 'Historical locations'
  | 'City experiences'
  | 'Family travel';

export type BudgetTier = 'Value' | 'Moderate' | 'Comfort' | 'Luxury';

export type TravelStyle =
  | 'Slow Travel'
  | 'Expedition'
  | 'Cultural Immersion'
  | 'Scenic & Wellness'
  | 'Family Friendly';

export interface NeighborhoodItem {
  name: string;
  nameAm: string;
  character: string;
  characterAm: string;
}

export interface ExperienceItem {
  id: string;
  destinationId: string;
  title: string;
  titleAm: string;
  category: TravelCategory;
  duration: string;
  durationAm: string;
  summary: string;
  summaryAm: string;
  bestTimeOfDay: string;
  bestTimeOfDayAm: string;
  illustrativeNote: string;
  illustrativeNoteAm: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  nameAm: string;
  region: string;
  regionAm: string;
  tagline: string;
  taglineAm: string;
  introduction: string;
  introductionAm: string;
  overview: string;
  overviewAm: string;
  neighborhoods: NeighborhoodItem[];
  attractions: string[];
  attractionsAm: string[];
  categories: TravelCategory[];
  budgetTier: BudgetTier;
  dailyDemoEstimateEtb: string;
  travelStyle: TravelStyle;
  estimatedDays: number;
  bestSeason: string;
  bestSeasonAm: string;
  coordinates: [number, number];
  elevationOrClimate: string;
  elevationOrClimateAm: string;
  heroImage: string;
  imageFocus?: string;
  galleryImages: string[];
  experiences: ExperienceItem[];
  suggestedActivities: string[];
  suggestedActivitiesAm: string[];
  travelTips: string[];
  travelTipsAm: string[];
  relatedIds: string[];
  featuredTier?: 'trending' | 'hidden-gem' | 'editorial';
}

export interface TravelCollection {
  id: string;
  title: string;
  titleAm: string;
  subtitle: string;
  subtitleAm: string;
  description: string;
  descriptionAm: string;
  curatedCountLabel: string;
  curatedCountLabelAm: string;
  image: string;
  destinationIds: string[];
}

export interface InspirationArticle {
  id: string;
  title: string;
  titleAm: string;
  kicker: string;
  kickerAm: string;
  readTime: string;
  readTimeAm: string;
  excerpt: string;
  excerptAm: string;
  destinationId: string;
  image: string;
}

export interface TripActivity {
  id: string;
  title: string;
  destinationId: string;
  destinationName: string;
  timeSlot: 'Morning' | 'Afternoon' | 'Evening' | 'Flexible';
  duration: string;
  notes: string;
}

export interface TripDay {
  dayNumber: number;
  title: string;
  activities: TripActivity[];
}

export interface Trip {
  id: string;
  title: string;
  destinationIds: string[];
  startDate: string;
  endDate: string;
  notes: string;
  days: TripDay[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  displayName: string;
  phone: string;
  avatarUrl: string;
  preferredCategories: TravelCategory[];
  theme: 'light' | 'dark';
  language: Language;
  isDemoActive: boolean;
}

export interface DestinationFilters {
  query: string;
  region: string;
  neighborhood: string;
  category: TravelCategory | 'All';
  budget: BudgetTier | 'All';
  style: TravelStyle | 'All';
  sortBy: 'featured' | 'duration-asc' | 'duration-desc' | 'name-asc';
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'success' | 'info' | 'warning';
}
