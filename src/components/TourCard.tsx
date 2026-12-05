import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TourItem } from '../types/tourism';
import { useApp } from '../context/AppContext';
import { EditablePhoto } from './EditablePhoto';

interface TourCardProps {
  tour: TourItem;
}

const CATEGORY_LABELS: Record<TourItem['category'], string> = {
  'day-tour': 'Day Tour',
  'round-tour': 'Round Tour',
  experience: 'Experience',
};

export function TourCard({ tour }: TourCardProps) {
  const { openTourDetails, openEnquiryWithContext } = useApp();

  return (
    <article className="group bg-white border border-[#071F42]/10 rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <div
        role="button"
        tabIndex={0}
        onClick={() => openTourDetails(tour.slug)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openTourDetails(tour.slug);
          }
        }}
        className="cursor-pointer"
      >
        <EditablePhoto
          slotId={tour.photoSlotId}
          slotLabel={tour.title}
          defaultSrc={tour.defaultImage}
          alt={tour.imageAlt}
          className="aspect-[4/3] w-full"
          imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        {/* Zero-pill inline metadata */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0B3D91]">
          <span>{CATEGORY_LABELS[tour.category]}</span>
          <span aria-hidden="true" className="text-[#071F42]/35">
            ·
          </span>
          <span className="text-[#071F42]/70">{tour.region}</span>
          <span aria-hidden="true" className="text-[#071F42]/35">
            ·
          </span>
          <span className="text-[#071F42]/70 tabular-nums">{tour.durationLabel}</span>
        </div>

        <h3 className="mt-2.5 text-xl font-semibold text-[#071F42] leading-snug">
          <button
            type="button"
            onClick={() => openTourDetails(tour.slug)}
            className="text-left hover:text-[#0B3D91] transition-colors cursor-pointer"
          >
            {tour.title}
          </button>
        </h3>

        <p className="mt-2 text-sm text-[#071F42]/75 leading-relaxed line-clamp-2 flex-1">
          {tour.subtitle}
        </p>

        <div className="mt-5 pt-4 border-t border-[#071F42]/10 flex items-center justify-between gap-3">
          <div className="text-xs">
            <div className="font-semibold text-[#071F42]">{tour.pricingLabel}</div>
            <div className="text-[#071F42]/60 mt-0.5">Private &amp; Tailor-Made</div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openTourDetails(tour.slug)}
              className="px-3 py-2 text-xs font-semibold text-[#0B3D91] hover:bg-[#EAF6FF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Details
            </button>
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
              className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {tour.availabilityLabel}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
