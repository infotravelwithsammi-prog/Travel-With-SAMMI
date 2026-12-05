import React, { useMemo } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { SRI_LANKA_REGIONS, TOURS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { DurationFilter, SriLankaRegion, TourCategory } from '../types/tourism';
import { TourCard } from '../components/TourCard';

interface TourCatalogPageProps {
  category: TourCategory;
}

const PAGE_COPY: Record<
  TourCategory,
  { kicker: string; title: string; description: string }
> = {
  'day-tour': {
    kicker: 'Single-Day Private Excursions',
    title: 'Sri Lanka Day Tours',
    description:
      'Focused, privately guided day itineraries designed around early starts, scenic backroads, and flexible local stops—never crowded coach timetables.',
  },
  'round-tour': {
    kicker: 'Multi-Day All-Island Circuits',
    title: 'Sri Lanka Round Tours',
    description:
      'Seamless multi-day journeys linking Sri Lanka’s cultural kingdoms, hill-country rail trails, wildlife sanctuaries, and coastal retreats with a dedicated chauffeur-guide.',
  },
  experience: {
    kicker: 'Authentic Local Encounters',
    title: 'Curated Experiences',
    description:
      'Hands-on cooking kitchens, mountain ridge treks, scenic railway luggage coordination, and quiet lagoon trails you can book standalone or weave into any round tour.',
  },
};

export function TourCatalogPage({ category }: TourCatalogPageProps) {
  const { searchFilters, setSearchFilters, resetSearchFilters, navigate } = useApp();
  const copy = PAGE_COPY[category];

  const filteredTours = useMemo(() => {
    return TOURS.filter((tour) => {
      if (tour.category !== category) return false;
      const matchesRegion =
        searchFilters.region === 'All Regions' || tour.region === searchFilters.region;
      const matchesDuration =
        searchFilters.duration === 'all' || tour.durationBucket === searchFilters.duration;
      const q = searchFilters.query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        tour.subtitle.toLowerCase().includes(q) ||
        tour.region.toLowerCase().includes(q) ||
        tour.overview.toLowerCase().includes(q);
      return matchesRegion && matchesDuration && matchesQuery;
    });
  }, [category, searchFilters]);

  const hasActiveFilters =
    searchFilters.region !== 'All Regions' ||
    searchFilters.duration !== 'all' ||
    searchFilters.query.trim() !== '';

  return (
    <div className="pt-20 bg-white">
      {/* Header Band */}
      <section className="bg-[#071F42] text-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#EAF6FF]/85">{copy.kicker}</p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-tight">
            {copy.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            {copy.description}
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#071F42]/10 bg-[#EAF6FF]/45">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-4 relative">
              <Search
                className="w-4 h-4 text-[#071F42]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchFilters.query}
                onChange={(e) =>
                  setSearchFilters((prev) => ({ ...prev, query: e.target.value }))
                }
                placeholder={`Search ${copy.title.toLowerCase()}...`}
                className="w-full h-10 pl-10 pr-3.5 text-sm bg-white border border-[#071F42]/15 rounded-md text-[#071F42] placeholder:text-[#071F42]/45 focus:border-[#008FD5]"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                aria-label="Filter by Sri Lanka region"
                value={searchFilters.region}
                onChange={(e) =>
                  setSearchFilters((prev) => ({
                    ...prev,
                    region: e.target.value as SriLankaRegion,
                  }))
                }
                className="w-full h-10 px-3 text-sm bg-white border border-[#071F42]/15 rounded-md text-[#071F42] focus:border-[#008FD5]"
              >
                {SRI_LANKA_REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                aria-label="Filter by duration"
                value={searchFilters.duration}
                onChange={(e) =>
                  setSearchFilters((prev) => ({
                    ...prev,
                    duration: e.target.value as DurationFilter,
                  }))
                }
                className="w-full h-10 px-3 text-sm bg-white border border-[#071F42]/15 rounded-md text-[#071F42] focus:border-[#008FD5]"
              >
                <option value="all">Any Duration</option>
                <option value="half-day">Half-Day</option>
                <option value="1-day">1 Day</option>
                <option value="2-5-days">2 – 5 Days</option>
                <option value="6-plus-days">6+ Days</option>
              </select>
            </div>

            <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-3">
              <span className="text-xs font-medium text-[#071F42]/70 tabular-nums whitespace-nowrap">
                {filteredTours.length} {filteredTours.length === 1 ? 'journey' : 'journeys'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetSearchFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B3D91] hover:text-[#071F42] whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        {filteredTours.length === 0 ? (
          <div className="text-center py-16 px-6 border border-[#071F42]/10 rounded-lg bg-[#EAF6FF]/35">
            <h2 className="font-display text-2xl font-semibold text-[#071F42]">
              No matching itineraries in this filter
            </h2>
            <p className="mt-2 text-sm text-[#071F42]/75 max-w-md mx-auto">
              Every Sri Lanka route can be customized around your exact starting point and travel
              dates. Reset your filters or build a custom trip directly.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetSearchFilters}
                className="px-4 py-2.5 text-sm font-semibold bg-white text-[#071F42] border border-[#071F42]/15 rounded-md hover:border-[#0B3D91] cursor-pointer"
              >
                Show All {copy.title}
              </button>
              <button
                type="button"
                onClick={() => navigate('trip-planner')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] cursor-pointer"
              >
                Build Custom Route
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        )}

        {/* Custom Route Footer Banner */}
        <div className="mt-16 p-7 sm:p-9 rounded-lg bg-[#EAF6FF] border border-[#008FD5]/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-[#071F42]">
              Want to adjust stops, pace, or departure location?
            </h2>
            <p className="mt-1.5 text-sm text-[#071F42]/75">
              All itineraries serve as starting inspiration. Tell us your preferred regions and
              dates to receive a tailored proposal on request.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('trip-planner')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Trip Planner
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
