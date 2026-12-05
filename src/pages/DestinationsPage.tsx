import React, { useMemo, useState } from 'react';
import { ArrowRight, Compass, Search } from 'lucide-react';
import { DESTINATIONS, SRI_LANKA_REGIONS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { SriLankaRegion } from '../types/tourism';
import { EditablePhoto } from '../components/EditablePhoto';

export function DestinationsPage() {
  const { navigate, setSearchFilters, setPlannerDraft, showToast } = useApp();
  const [regionFilter, setRegionFilter] = useState<SriLankaRegion>('All Regions');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      const matchesRegion = regionFilter === 'All Regions' || dest.region === regionFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q) ||
        dest.summary.toLowerCase().includes(q) ||
        dest.signatureSights.some((s) => s.toLowerCase().includes(q));
      return matchesRegion && matchesQuery;
    });
  }, [regionFilter, query]);

  const handleBrowseRegionTours = (region: Exclude<SriLankaRegion, 'All Regions'>) => {
    setSearchFilters({
      region,
      category: 'all',
      duration: 'all',
      query: '',
    });
    navigate('day-tours');
  };

  const handleAddRegionToPlanner = (region: Exclude<SriLankaRegion, 'All Regions'>) => {
    setPlannerDraft((prev) => ({
      ...prev,
      selectedRegions: prev.selectedRegions.includes(region)
        ? prev.selectedRegions
        : [...prev.selectedRegions, region],
    }));
    showToast(`${region} added to your Tailor-Made Trip Planner.`);
    navigate('trip-planner');
  };

  return (
    <div className="pt-20 bg-white">
      {/* Header Band */}
      <section className="bg-[#071F42] text-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#EAF6FF]/85">Sri Lanka Regional Guide</p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-tight">
            Destinations Across the Island
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            Every region of Sri Lanka holds a distinct climate, elevation, and rhythm. Explore our
            regional guide to choose the landscapes that inspire your itinerary.
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="border-b border-[#071F42]/10 bg-[#EAF6FF]/45">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {SRI_LANKA_REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  regionFilter === region
                    ? 'bg-[#071F42] text-white'
                    : 'bg-white text-[#071F42]/80 border border-[#071F42]/12 hover:border-[#0B3D91]'
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#071F42]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search places or landmarks..."
              className="w-full h-10 pl-10 pr-3.5 text-sm bg-white border border-[#071F42]/15 rounded-md text-[#071F42] placeholder:text-[#071F42]/45 focus:border-[#008FD5]"
            />
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        {filtered.length === 0 ? (
          <div className="text-center py-16 border border-[#071F42]/10 rounded-lg bg-[#EAF6FF]/30 px-6">
            <p className="text-base font-semibold text-[#071F42]">
              No destinations matched your current search.
            </p>
            <button
              type="button"
              onClick={() => {
                setRegionFilter('All Regions');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold bg-[#0B3D91] text-white rounded-md hover:bg-[#071F42] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {filtered.map((dest) => (
              <article
                key={dest.id}
                className="grid grid-cols-1 lg:grid-cols-12 border border-[#071F42]/10 rounded-lg overflow-hidden bg-white items-stretch"
              >
                <div className="lg:col-span-5 min-h-[260px]">
                  <EditablePhoto
                    slotId={dest.photoSlotId}
                    slotLabel={dest.name}
                    defaultSrc={dest.defaultImage}
                    alt={dest.imageAlt}
                    className="w-full h-full min-h-[260px]"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0B3D91]">
                      <span>{dest.region}</span>
                      <span aria-hidden="true" className="text-[#071F42]/35">
                        ·
                      </span>
                      <span className="text-[#071F42]/70">{dest.elevationOrCoast}</span>
                    </div>

                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#071F42]">
                      {dest.name}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-[#071F42]/80 leading-relaxed">
                      {dest.summary}
                    </p>

                    <div className="mt-5 pt-5 border-t border-[#071F42]/10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <h3 className="font-sans text-xs font-semibold text-[#071F42]/65">
                          Key Landmarks &amp; Experiences
                        </h3>
                        <ul className="mt-2 space-y-1.5 text-sm text-[#071F42]/85">
                          {dest.signatureSights.map((sight) => (
                            <li key={sight}>{sight}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-sans text-xs font-semibold text-[#071F42]/65">
                          Seasonal Travel Guidance
                        </h3>
                        <p className="mt-2 text-sm text-[#071F42]/80 leading-relaxed">
                          {dest.bestMonthsNote}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#071F42]/10 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleAddRegionToPlanner(dest.region)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      Add to Trip Planner
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBrowseRegionTours(dest.region)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0B3D91] border border-[#0B3D91]/25 rounded-md hover:bg-[#EAF6FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Explore Tours in Region
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
