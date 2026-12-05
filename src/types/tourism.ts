export type PageId =
  | 'home'
  | 'destinations'
  | 'day-tours'
  | 'round-tours'
  | 'experiences'
  | 'private-transfers'
  | 'trip-planner'
  | 'about'
  | 'blog'
  | 'contact'
  | 'tour-details'
  | 'booking-enquiries';

export type SriLankaRegion =
  | 'All Regions'
  | 'Cultural Triangle'
  | 'Central Highlands'
  | 'South Coast'
  | 'West & Colombo'
  | 'Wildlife & Wilderness'
  | 'East Coast'
  | 'Northern Heritage';

export type TourCategory = 'day-tour' | 'round-tour' | 'experience';

export type DurationFilter = 'all' | 'half-day' | '1-day' | '2-5-days' | '6-plus-days';

export interface ItineraryDay {
  dayLabel: string;
  title: string;
  summary: string;
  overnightNote?: string;
}

export interface TourItem {
  id: string;
  slug: string;
  category: TourCategory;
  title: string;
  subtitle: string;
  region: Exclude<SriLankaRegion, 'All Regions'>;
  durationLabel: string;
  durationBucket: Exclude<DurationFilter, 'all'>;
  pace: 'Relaxed' | 'Moderate' | 'Active';
  departureBase: string;
  bestSeasonNote: string;
  photoSlotId: string;
  defaultImage: string;
  imageAlt: string;
  overview: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  includedGuidance: string[];
  excludedGuidance: string[];
  pricingLabel: 'Price on Request';
  availabilityLabel: 'Check Availability';
  featured?: boolean;
}

export interface DestinationItem {
  id: string;
  name: string;
  region: Exclude<SriLankaRegion, 'All Regions'>;
  tagline: string;
  elevationOrCoast: string;
  bestMonthsNote: string;
  summary: string;
  signatureSights: string[];
  photoSlotId: string;
  defaultImage: string;
  imageAlt: string;
  featuredOnHome?: boolean;
}

export interface TransferRoute {
  id: string;
  origin: string;
  destination: string;
  regionCorridor: Exclude<SriLankaRegion, 'All Regions'>;
  estimatedDriveTime: string;
  distanceKm: number;
  optionalStops: string[];
  routeNotes: string;
}

export interface VehicleClass {
  id: string;
  name: string;
  passengerCapacity: string;
  luggageGuidance: string;
  idealFor: string;
  comfortNotes: string[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Planning Guide' | 'Cultural Notes' | 'Scenic Routes' | 'Wildlife & Nature';
  readTime: string;
  seasonFocus: string;
  excerpt: string;
  photoSlotId: string;
  defaultImage: string;
  imageAlt: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface PhotoOverride {
  dataUrl: string;
  caption?: string;
  fileName: string;
  updatedAt: string;
}

export interface SearchFilterState {
  region: SriLankaRegion;
  category: 'all' | TourCategory;
  duration: DurationFilter;
  query: string;
}

export interface EnquiryContext {
  sourceType: 'tour' | 'transfer' | 'tailor-made' | 'general';
  referenceTitle: string;
  region?: string;
  duration?: string;
  routeSummary?: string;
  customNotes?: string;
}

export interface BookingEnquiryRecord {
  id: string;
  createdAt: string;
  sourceType: EnquiryContext['sourceType'];
  referenceTitle: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  travelStartDate: string;
  durationDays: string;
  adults: number;
  children: number;
  accommodationStyle: string;
  message: string;
  selectedRegions?: string[];
  selectedInterests?: string[];
  vehiclePreference?: string;
}

export interface TripPlannerDraft {
  selectedRegions: Exclude<SriLankaRegion, 'All Regions'>[];
  selectedInterests: string[];
  preferredStartDate: string;
  durationDays: number;
  pace: 'Slow & Scenic' | 'Balanced Explorer' | 'Active & Comprehensive';
  adults: number;
  children: number;
  accommodationStyle: 'Boutique & Character' | 'Comfort 4-Star' | 'Luxury & Heritage' | 'Flexible / Advise Me';
  vehiclePreference: string;
  specialNotes: string;
}
