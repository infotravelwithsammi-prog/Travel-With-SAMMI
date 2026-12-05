import React, { useMemo } from 'react';
import { ArrowLeft, ArrowRight, Check, Minus } from 'lucide-react';
import { TOURS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { EditablePhoto } from '../components/EditablePhoto';
import { TourCard } from '../components/TourCard';
import { PageId } from '../types/tourism';

export function TourDetailsPage() {
  const { activeTourSlug, navigate, openEnquiryWithContext } = useApp();

  const tour = useMemo(() => {
    return TOURS.find((t) => t.slug === activeTourSlug) ?? TOURS[0];
  }, [activeTourSlug]);

  const relatedTours = useMemo(() => {
    return TOURS.filter((t) => t.id !== tour.id && t.category === tour.category).slice(0, 3);
  }, [tour]);

  const parentPage: PageId =
    tour.category === 'day-tour'
      ? 'day-tours'
      : tour.category === 'round-tour'
        ? 'round-tours'
        : 'experiences';

  const parentLabel =
    tour.category === 'day-tour'
      ? 'Day Tours'
      : tour.category === 'round-tour'
        ? 'Round Tours'
        : 'Experiences';

  return (
    <div className="pt-20 bg-white">
      {/* Top Breadcrumb & Title */}
      <section className="bg-[#071F42] text-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => navigate(parentPage)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EAF6FF]/85 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to {parentLabel}
          </button>

          <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#EAF6FF]/85">
            <span>{parentLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{tour.region}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{tour.durationLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Pace: {tour.pace}</span>
          </div>

          <h1 className="mt-2.5 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-tight max-w-4xl">
            {tour.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            {tour.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-8 space-y-12">
            <EditablePhoto
              slotId={tour.photoSlotId}
              slotLabel={tour.title}
              defaultSrc={tour.defaultImage}
              alt={tour.imageAlt}
              className="aspect-[16/10] w-full rounded-xl border border-[#071F42]/10"
              priority
            />

            {/* Overview */}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#071F42]">
                Journey Overview
              </h2>
              <p className="mt-3 text-base text-[#071F42]/80 leading-relaxed">{tour.overview}</p>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-lg bg-[#EAF6FF]/55 border border-[#071F42]/10 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#071F42]/60">Suggested Starting Base</dt>
                  <dd className="mt-1 font-medium text-[#071F42]">{tour.departureBase}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#071F42]/60">Seasonal Guidance</dt>
                  <dd className="mt-1 font-medium text-[#071F42]">{tour.bestSeasonNote}</dd>
                </div>
              </dl>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                Journey Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {tour.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#071F42]/85">
                    <Check
                      className="w-4 h-4 text-[#008FD5] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day / Segment Outline */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                Indicative Itinerary Outline
              </h2>
              <p className="mt-1.5 text-sm text-[#071F42]/65">
                Every stop and departure window can be adjusted to match your pace and interests.
              </p>

              <div className="mt-6 divide-y divide-[#071F42]/10 border-y border-[#071F42]/10">
                {tour.itinerary.map((segment) => (
                  <div
                    key={segment.dayLabel}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3"
                  >
                    <div className="sm:col-span-3 text-sm font-semibold text-[#0B3D91] tabular-nums">
                      {segment.dayLabel}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-sans text-base font-semibold text-[#071F42]">
                        {segment.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#071F42]/75 leading-relaxed">
                        {segment.summary}
                      </p>
                      {segment.overnightNote && (
                        <p className="mt-2 text-xs font-medium text-[#008FD5]">
                          Suggested Overnight Base: {segment.overnightNote}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions Guidance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#071F42]">
                  Typically Included
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {tour.includedGuidance.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm text-[#071F42]/80">
                      <Check
                        className="w-4 h-4 text-[#008FD5] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#071F42]">
                  Quoted Separately / Optional
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {tour.excludedGuidance.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm text-[#071F42]/75">
                      <Minus
                        className="w-4 h-4 text-[#071F42]/45 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Enquiry Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#EAF6FF]/70 border border-[#071F42]/12 rounded-xl p-6 sm:p-7 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0B3D91]">Private Booking Terms</p>
              <div className="mt-1 font-display text-2xl font-semibold text-[#071F42]">
                {tour.pricingLabel}
              </div>
              <p className="mt-1.5 text-xs text-[#071F42]/70 leading-relaxed">
                Quoted transparently per group according to your exact dates, vehicle preference,
                and hotel choices. No online payment required to enquire.
              </p>
            </div>

            <dl className="py-4 border-y border-[#071F42]/10 space-y-2.5 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-[#071F42]/65">Region</dt>
                <dd className="font-medium text-[#071F42] text-right">{tour.region}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#071F42]/65">Duration</dt>
                <dd className="font-medium text-[#071F42] text-right tabular-nums">
                  {tour.durationLabel}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#071F42]/65">Tour Format</dt>
                <dd className="font-medium text-[#071F42] text-right">Private &amp; Customizable</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#071F42]/65">Availability</dt>
                <dd className="font-medium text-[#0B3D91] text-right">{tour.availabilityLabel}</dd>
              </div>
            </dl>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() =>
                  openEnquiryWithContext({
                    sourceType: 'tour',
                    referenceTitle: tour.title,
                    region: tour.region,
                    duration: tour.durationLabel,
                  })
                }
                className="w-full py-3.5 px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors cursor-pointer"
              >
                Check Availability &amp; Request Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate('trip-planner')}
                className="w-full py-3 px-5 text-sm font-semibold text-[#0B3D91] bg-white border border-[#0B3D91]/25 rounded-md hover:bg-[#0B3D91] hover:text-white transition-colors cursor-pointer"
              >
                Customize in Trip Planner
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Journeys */}
      {relatedTours.length > 0 && (
        <section className="bg-[#EAF6FF]/45 border-t border-[#071F42]/10 py-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#071F42] mb-8">
              More {parentLabel} Across Sri Lanka
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTours.map((item) => (
                <TourCard key={item.id} tour={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
