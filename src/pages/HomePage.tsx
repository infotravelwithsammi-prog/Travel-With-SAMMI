import React, { useMemo, useState } from 'react';
import { ArrowRight, Compass, Search } from 'lucide-react';
import { DESTINATIONS, GENERATED_IMAGES, SRI_LANKA_REGIONS, TOURS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { DurationFilter, SriLankaRegion, TourCategory } from '../types/tourism';
import { EditablePhoto } from '../components/EditablePhoto';
import { TourCard } from '../components/TourCard';

export function HomePage() {
  const { navigate, runHomeSearch, setSearchFilters } = useApp();

  const [selectedRegion, setSelectedRegion] = useState<SriLankaRegion>('All Regions');
  const [selectedCategory, setSelectedCategory] = useState<'all' | TourCategory>('all');
  const [selectedDuration, setSelectedDuration] = useState<DurationFilter>('all');
  const [showcaseTab, setShowcaseTab] = useState<'featured' | TourCategory>('featured');

  const homeDestinations = useMemo(
    () => DESTINATIONS.filter((d) => d.featuredOnHome).slice(0, 6),
    []
  );

  const visibleTours = useMemo(() => {
    if (showcaseTab === 'featured') {
      return TOURS.filter((t) => t.featured).slice(0, 6);
    }
    return TOURS.filter((t) => t.category === showcaseTab).slice(0, 3);
  }, [showcaseTab]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runHomeSearch({
      region: selectedRegion,
      category: selectedCategory,
      duration: selectedDuration,
      query: '',
    });
  };

  const exploreDestinationTours = (region: Exclude<SriLankaRegion, 'All Regions'>) => {
    setSearchFilters({
      region,
      category: 'all',
      duration: 'all',
      query: '',
    });
    navigate('day-tours');
  };

  return (
    <div className="bg-white">
      {/* Cinematic Full-Bleed Hero */}
      <section className="relative min-h-[620px] lg:min-h-[700px] flex items-end pb-28 sm:pb-32 pt-28">
        <div className="absolute inset-0">
          <EditablePhoto
            slotId="hero-home-main"
            slotLabel="Homepage Hero — Sigiriya Sunrise"
            defaultSrc={GENERATED_IMAGES.sigiriyaHero}
            alt="Sigiriya Lion Rock rising above emerald Sri Lankan jungle mist at golden sunrise"
            className="w-full h-full"
            priority
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071F42]/90 via-[#071F42]/45 to-[#071F42]/30"
          />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 w-full">
          <div className="max-w-3xl text-white">
            <p className="text-sm font-medium text-[#EAF6FF] tracking-wide">
              Sri Lanka · All-Island Private Touring
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.35rem,4.5vw,4.15rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Beyond the Tourist Trail.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#EAF6FF]/90 leading-relaxed max-w-2xl">
              Discover Sri Lanka at your own pace—from sunrise ascents in the Cultural Triangle and
              misty highland tea ridges to quiet national park tracks and palm-lined southern bays.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('trip-planner')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Plan My Sri Lanka Trip
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('round-tours')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/35 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Browse Round Tours
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Tour Search Panel */}
      <section aria-label="Tour Search" className="relative z-20 -mt-16 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto bg-white border border-[#071F42]/12 rounded-xl shadow-[0_18px_50px_rgba(7,31,66,0.12)] p-5 sm:p-6">
          <form
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
          >
            <div className="lg:col-span-4">
              <label
                htmlFor="home-search-region"
                className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
              >
                Sri Lanka Region
              </label>
              <select
                id="home-search-region"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value as SriLankaRegion)}
                className="w-full h-11 px-3.5 text-sm text-[#071F42] bg-[#EAF6FF]/45 border border-[#071F42]/15 rounded-md focus:border-[#008FD5] focus:bg-white transition-colors"
              >
                {SRI_LANKA_REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="home-search-category"
                className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
              >
                Journey Style
              </label>
              <select
                id="home-search-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as 'all' | TourCategory)}
                className="w-full h-11 px-3.5 text-sm text-[#071F42] bg-[#EAF6FF]/45 border border-[#071F42]/15 rounded-md focus:border-[#008FD5] focus:bg-white transition-colors"
              >
                <option value="all">All Journeys</option>
                <option value="day-tour">Day Tours</option>
                <option value="round-tour">Multi-Day Round Tours</option>
                <option value="experience">Curated Experiences</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="home-search-duration"
                className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
              >
                Duration
              </label>
              <select
                id="home-search-duration"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value as DurationFilter)}
                className="w-full h-11 px-3.5 text-sm text-[#071F42] bg-[#EAF6FF]/45 border border-[#071F42]/15 rounded-md focus:border-[#008FD5] focus:bg-white transition-colors"
              >
                <option value="all">Any Duration</option>
                <option value="half-day">Half-Day</option>
                <option value="1-day">Full Day</option>
                <option value="2-5-days">2 – 5 Days</option>
                <option value="6-plus-days">6+ Days All-Island</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full h-11 inline-flex items-center justify-center gap-2 px-4 text-sm font-semibold bg-[#0B3D91] text-white rounded-md hover:bg-[#071F42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                Explore
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Section 1: Asymmetric All-Island Destinations Showcase */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#008FD5]">All-Island Coverage</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071F42] leading-tight">
              Six Landscapes Within One Remarkable Island
            </h2>
            <p className="mt-3 text-base text-[#071F42]/75 leading-relaxed">
              From ancient dry-zone kingdoms and cool central tea valleys to unhurried southern bays
              and northern heritage—explore Sri Lanka region by region.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('destinations')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D91] hover:text-[#071F42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            All Destinations
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {homeDestinations.map((dest, index) => {
            const isLead = index === 0;
            return (
              <article
                key={dest.id}
                className={`group relative rounded-lg overflow-hidden border border-[#071F42]/10 bg-[#071F42] ${
                  isLead ? 'md:col-span-2 lg:col-span-2 min-h-[340px]' : 'min-h-[300px]'
                }`}
              >
                <EditablePhoto
                  slotId={dest.photoSlotId}
                  slotLabel={dest.name}
                  defaultSrc={dest.defaultImage}
                  alt={dest.imageAlt}
                  className="absolute inset-0 w-full h-full"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071F42]/90 via-[#071F42]/35 to-transparent"
                />

                <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-7 text-white">
                  <p className="text-xs font-medium text-[#EAF6FF]/90">
                    {dest.region} · {dest.elevationOrCoast}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                    {dest.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#EAF6FF]/85 max-w-lg line-clamp-2">
                    {dest.tagline}
                  </p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => exploreDestinationTours(dest.region)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9F1C] hover:text-white transition-colors cursor-pointer"
                    >
                      View Region Journeys
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Curated Tours & Experiences Band (Ice Blue Surface) */}
      <section className="bg-[#EAF6FF]/65 border-y border-[#071F42]/8 py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0B3D91]">Private Touring Collection</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071F42]">
                Crafted Day Tours, Round Tours &amp; Local Experiences
              </h2>
              <p className="mt-3 text-base text-[#071F42]/75">
                Every itinerary is private to your group and priced transparently on request based
                on season, vehicle class, and accommodation preference.
              </p>
            </div>

            {/* Functional Interactive Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Filter featured journeys"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#071F42]/12 rounded-lg self-start lg:self-auto"
            >
              {(
                [
                  { id: 'featured', label: 'Featured' },
                  { id: 'day-tour', label: 'Day Tours' },
                  { id: 'round-tour', label: 'Round Tours' },
                  { id: 'experience', label: 'Experiences' },
                ] as { id: 'featured' | TourCategory; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={showcaseTab === tab.id}
                  onClick={() => setShowcaseTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showcaseTab === tab.id
                      ? 'bg-[#071F42] text-white'
                      : 'text-[#071F42]/75 hover:text-[#071F42]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('day-tours')}
              className="px-5 py-2.5 text-sm font-semibold text-[#071F42] bg-white border border-[#071F42]/15 rounded-md hover:border-[#0B3D91] hover:text-[#0B3D91] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All Day Tours
            </button>
            <button
              type="button"
              onClick={() => navigate('round-tours')}
              className="px-5 py-2.5 text-sm font-semibold text-[#071F42] bg-white border border-[#071F42]/15 rounded-md hover:border-[#0B3D91] hover:text-[#0B3D91] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All Round Tours
            </button>
            <button
              type="button"
              onClick={() => navigate('experiences')}
              className="px-5 py-2.5 text-sm font-semibold text-[#071F42] bg-white border border-[#071F42]/15 rounded-md hover:border-[#0B3D91] hover:text-[#0B3D91] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All Experiences
            </button>
          </div>
        </div>
      </section>

      {/* Section 3: Editorial Numbered Approach (Honest Principles — No Fake Reviews/Stats) */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#008FD5]">The LankaTrailMate Way</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071F42] leading-tight">
              Thoughtful Route Design Over Rushed Bus Schedules
            </h2>
            <p className="mt-4 text-base text-[#071F42]/75 leading-relaxed">
              Sri Lanka’s roads reward local timing—knowing which rock summit to climb at dawn,
              which national park entrance stays calm, and which coastal side enjoys dry sunshine
              during your travel month.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D91] hover:text-[#071F42] transition-colors cursor-pointer"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#071F42]/10 border-y border-[#071F42]/10">
            {[
              {
                num: '01.',
                title: 'Seasonal All-Island Routing',
                body: 'Sri Lanka has two distinct monsoon patterns. We align Cultural Triangle, Highland, South Coast, East Coast, and Northern routes with your exact travel window.',
              },
              {
                num: '02.',
                title: 'Private Chauffeur-Guided Flexibility',
                body: 'Travel solely with your companions in an air-conditioned private vehicle—pausing at tea viewpoints, rural fruit stands, or quiet temples whenever curiosity strikes.',
              },
              {
                num: '03.',
                title: 'Transparent Proposals on Request',
                body: 'Rather than publishing generic automated rates, every enquiry receives a clear itinerary outline and itemized quotation matched to your dates and group size.',
              },
              {
                num: '04.',
                title: 'Direct Local Coordination',
                body: 'From Bandaranaike Airport arrivals and scenic rail luggage handoffs to private safari jeeps, every leg is coordinated under one point of contact.',
              },
            ].map((item) => (
              <div key={item.num} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-2 font-display text-xl font-semibold text-[#008FD5] tabular-nums">
                  {item.num}
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-sans text-base font-semibold text-[#071F42]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#071F42]/75 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Tailor-Made Trip Planner & Private Transfers Conversion Band */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-20 lg:pb-24">
        <div className="bg-[#071F42] text-white rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF9F1C]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Bespoke Sri Lanka Journey Planning</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Design Your Custom Route in Four Simple Steps
            </h2>
            <p className="mt-4 text-base text-[#EAF6FF]/85 leading-relaxed max-w-xl">
              Select the Sri Lankan regions, travel pace, interests, and vehicle style that fit your
              trip. Generate a clear itinerary brief and send your enquiry with zero obligation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('trip-planner')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start Trip Planner
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('private-transfers')}
                className="px-5 py-3.5 text-sm font-semibold text-white border border-white/25 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Private Transfers
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[280px]">
            <EditablePhoto
              slotId="home-planner-banner"
              slotLabel="Homepage Tailor-Made Section — Ella Tea Hills"
              defaultSrc={GENERATED_IMAGES.ellaHighlands}
              alt="Misty highland tea hills and stone viaduct in Ella, Sri Lanka"
              className="w-full h-full min-h-[280px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
