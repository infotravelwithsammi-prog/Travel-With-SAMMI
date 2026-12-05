import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  BookingEnquiryRecord,
  EnquiryContext,
  PageId,
  PhotoOverride,
  SearchFilterState,
  TripPlannerDraft,
} from '../types/tourism';

const PHOTO_STORAGE_KEY = 'ltm_photo_overrides_v1';
const ENQUIRY_STORAGE_KEY = 'ltm_enquiries_v1';

interface AppContextValue {
  currentPage: PageId;
  activeTourSlug: string | null;
  activeBlogSlug: string | null;
  navigate: (page: PageId, options?: { tourSlug?: string; blogSlug?: string }) => void;
  openTourDetails: (slug: string) => void;
  openBlogArticle: (slug: string) => void;

  // Shared Search & Filters
  searchFilters: SearchFilterState;
  setSearchFilters: React.Dispatch<React.SetStateAction<SearchFilterState>>;
  resetSearchFilters: () => void;
  runHomeSearch: (next: SearchFilterState) => void;

  // Editable Photo Placeholders (Live Photo-Swap Editor)
  editPhotosMode: boolean;
  setEditPhotosMode: React.Dispatch<React.SetStateAction<boolean>>;
  photoOverrides: Record<string, PhotoOverride>;
  setPhotoOverride: (slotId: string, override: PhotoOverride) => void;
  resetPhotoSlot: (slotId: string) => void;
  resetAllPhotos: () => void;
  customPhotoCount: number;

  // Booking Enquiries & Tailor-Made Planner
  enquiryContext: EnquiryContext | null;
  openEnquiryWithContext: (ctx: EnquiryContext) => void;
  clearEnquiryContext: () => void;
  enquiries: BookingEnquiryRecord[];
  submitEnquiry: (
    payload: Omit<BookingEnquiryRecord, 'id' | 'createdAt'>
  ) => BookingEnquiryRecord;
  plannerDraft: TripPlannerDraft;
  setPlannerDraft: React.Dispatch<React.SetStateAction<TripPlannerDraft>>;
  resetPlannerDraft: () => void;

  // Lightweight user feedback toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const DEFAULT_FILTERS: SearchFilterState = {
  region: 'All Regions',
  category: 'all',
  duration: 'all',
  query: '',
};

const DEFAULT_PLANNER_DRAFT: TripPlannerDraft = {
  selectedRegions: ['Cultural Triangle', 'Central Highlands', 'South Coast'],
  selectedInterests: ['Ancient Heritage & Culture', 'Misty Tea Hills & Scenic Rail'],
  preferredStartDate: '',
  durationDays: 10,
  pace: 'Balanced Explorer',
  adults: 2,
  children: 0,
  accommodationStyle: 'Boutique & Character',
  vehiclePreference: 'Air-Conditioned Sedan',
  specialNotes: '',
};

function parseHashRoute(): { page: PageId; tourSlug: string | null; blogSlug: string | null } {
  if (typeof window === 'undefined') {
    return { page: 'home', tourSlug: null, blogSlug: null };
  }
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home', tourSlug: null, blogSlug: null };

  if (raw.startsWith('tour/')) {
    return { page: 'tour-details', tourSlug: raw.slice(5), blogSlug: null };
  }
  if (raw.startsWith('blog/')) {
    return { page: 'blog', tourSlug: null, blogSlug: raw.slice(5) };
  }

  const validPages: PageId[] = [
    'home',
    'destinations',
    'day-tours',
    'round-tours',
    'experiences',
    'private-transfers',
    'trip-planner',
    'about',
    'blog',
    'contact',
    'tour-details',
    'booking-enquiries',
  ];
  if (validPages.includes(raw as PageId)) {
    return { page: raw as PageId, tourSlug: null, blogSlug: null };
  }
  return { page: 'home', tourSlug: null, blogSlug: null };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initialRoute = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [activeTourSlug, setActiveTourSlug] = useState<string | null>(initialRoute.tourSlug);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(initialRoute.blogSlug);

  const [searchFilters, setSearchFilters] = useState<SearchFilterState>(DEFAULT_FILTERS);
  const [editPhotosMode, setEditPhotosMode] = useState(false);

  const [photoOverrides, setPhotoOverrides] = useState<Record<string, PhotoOverride>>(() => {
    try {
      const saved = window.localStorage.getItem(PHOTO_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, PhotoOverride>) : {};
    } catch {
      return {};
    }
  });

  const [enquiries, setEnquiries] = useState<BookingEnquiryRecord[]>(() => {
    try {
      const saved = window.localStorage.getItem(ENQUIRY_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BookingEnquiryRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [enquiryContext, setEnquiryContext] = useState<EnquiryContext | null>(null);
  const [plannerDraft, setPlannerDraft] = useState<TripPlannerDraft>(DEFAULT_PLANNER_DRAFT);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentPage(parsed.page);
      setActiveTourSlug(parsed.tourSlug);
      setActiveBlogSlug(parsed.blogSlug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (page: PageId, options?: { tourSlug?: string; blogSlug?: string }) => {
      setCurrentPage(page);
      setActiveTourSlug(options?.tourSlug ?? null);
      setActiveBlogSlug(options?.blogSlug ?? null);

      let hash = `#${page}`;
      if (page === 'tour-details' && options?.tourSlug) {
        hash = `#tour/${options.tourSlug}`;
      } else if (page === 'blog' && options?.blogSlug) {
        hash = `#blog/${options.blogSlug}`;
      }
      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const openTourDetails = useCallback(
    (slug: string) => {
      navigate('tour-details', { tourSlug: slug });
    },
    [navigate]
  );

  const openBlogArticle = useCallback(
    (slug: string) => {
      navigate('blog', { blogSlug: slug });
    },
    [navigate]
  );

  const resetSearchFilters = useCallback(() => {
    setSearchFilters(DEFAULT_FILTERS);
  }, []);

  const runHomeSearch = useCallback(
    (next: SearchFilterState) => {
      setSearchFilters(next);
      if (next.category === 'day-tour') {
        navigate('day-tours');
      } else if (next.category === 'round-tour') {
        navigate('round-tours');
      } else if (next.category === 'experience') {
        navigate('experiences');
      } else {
        navigate('round-tours');
      }
    },
    [navigate]
  );

  const setPhotoOverride = useCallback(
    (slotId: string, override: PhotoOverride) => {
      setPhotoOverrides((prev) => {
        const next = { ...prev, [slotId]: override };
        try {
          window.localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(next));
        } catch {
          showToast('Photo preview applied for this session (browser storage full for persistence).');
        }
        return next;
      });
      showToast('Original travel photograph updated.');
    },
    [showToast]
  );

  const resetPhotoSlot = useCallback(
    (slotId: string) => {
      setPhotoOverrides((prev) => {
        const next = { ...prev };
        delete next[slotId];
        try {
          window.localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage error
        }
        return next;
      });
      showToast('Restored default Sri Lanka photograph.');
    },
    [showToast]
  );

  const resetAllPhotos = useCallback(() => {
    setPhotoOverrides({});
    try {
      window.localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // ignore storage error
    }
    showToast('All photo slots restored to curated defaults.');
  }, [showToast]);

  const openEnquiryWithContext = useCallback(
    (ctx: EnquiryContext) => {
      setEnquiryContext(ctx);
      navigate('booking-enquiries');
    },
    [navigate]
  );

  const clearEnquiryContext = useCallback(() => {
    setEnquiryContext(null);
  }, []);

  const submitEnquiry = useCallback(
    (payload: Omit<BookingEnquiryRecord, 'id' | 'createdAt'>) => {
      const refNum = `LTM-${Math.floor(100000 + Math.random() * 900000)}`;
      const record: BookingEnquiryRecord = {
        ...payload,
        id: refNum,
        createdAt: new Date().toISOString(),
      };
      setEnquiries((prev) => {
        const next = [record, ...prev];
        try {
          window.localStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
        return next;
      });
      showToast(`Enquiry ${refNum} recorded locally.`);
      return record;
    },
    [showToast]
  );

  const resetPlannerDraft = useCallback(() => {
    setPlannerDraft(DEFAULT_PLANNER_DRAFT);
  }, []);

  const customPhotoCount = useMemo(() => Object.keys(photoOverrides).length, [photoOverrides]);

  const value = useMemo<AppContextValue>(
    () => ({
      currentPage,
      activeTourSlug,
      activeBlogSlug,
      navigate,
      openTourDetails,
      openBlogArticle,
      searchFilters,
      setSearchFilters,
      resetSearchFilters,
      runHomeSearch,
      editPhotosMode,
      setEditPhotosMode,
      photoOverrides,
      setPhotoOverride,
      resetPhotoSlot,
      resetAllPhotos,
      customPhotoCount,
      enquiryContext,
      openEnquiryWithContext,
      clearEnquiryContext,
      enquiries,
      submitEnquiry,
      plannerDraft,
      setPlannerDraft,
      resetPlannerDraft,
      toastMessage,
      showToast,
    }),
    [
      currentPage,
      activeTourSlug,
      activeBlogSlug,
      navigate,
      openTourDetails,
      openBlogArticle,
      searchFilters,
      resetSearchFilters,
      runHomeSearch,
      editPhotosMode,
      photoOverrides,
      setPhotoOverride,
      resetPhotoSlot,
      resetAllPhotos,
      customPhotoCount,
      enquiryContext,
      openEnquiryWithContext,
      clearEnquiryContext,
      enquiries,
      submitEnquiry,
      plannerDraft,
      resetPlannerDraft,
      toastMessage,
      showToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
