import React from 'react';
import { Camera, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageId } from '../types/tourism';

export function Footer() {
  const { navigate, editPhotosMode, setEditPhotosMode, customPhotoCount, resetAllPhotos } =
    useApp();

  const linkClass =
    'text-sm text-[#EAF6FF]/80 hover:text-white transition-colors text-left cursor-pointer';

  const navLink = (id: PageId, label: string) => (
    <li key={id}>
      <button type="button" onClick={() => navigate(id)} className={linkClass}>
        {label}
      </button>
    </li>
  );

  return (
    <footer className="bg-[#071F42] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-2xl font-semibold tracking-tight text-white cursor-pointer"
            >
              LankaTrailMate
            </button>
            <p className="text-sm text-[#EAF6FF]/85 leading-relaxed max-w-sm">
              Beyond the Tourist Trail. Independent all-island Sri Lanka journey design, private
              chauffeur-guided touring, and unhurried regional discovery.
            </p>
            <p className="text-xs text-[#EAF6FF]/60 leading-relaxed max-w-sm">
              All tours and private transfers are quoted transparently on request with no hidden
              tiers or automated placeholder pricing.
            </p>
          </div>

          {/* Column 1: Explore */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-white">Explore Sri Lanka</h3>
            <ul className="space-y-2.5">
              {navLink('home', 'Home')}
              {navLink('destinations', 'Destinations')}
              {navLink('day-tours', 'Day Tours')}
              {navLink('round-tours', 'Round Tours')}
              {navLink('experiences', 'Experiences')}
            </ul>
          </div>

          {/* Column 2: Plan & Travel */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-white">Travel Services</h3>
            <ul className="space-y-2.5">
              {navLink('private-transfers', 'Private Transfers')}
              {navLink('trip-planner', 'Tailor-Made Trip Planner')}
              {navLink('booking-enquiries', 'Booking Enquiries')}
              {navLink('blog', 'Travel Blog')}
            </ul>
          </div>

          {/* Column 3: Company & Photo Swap Utility */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2.5">
              {navLink('about', 'About Us')}
              {navLink('contact', 'Contact Us')}
            </ul>
          </div>
        </div>

        {/* Owner Photo-Swap Utility Row */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-[#EAF6FF]/70 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© {new Date().getFullYear()} LankaTrailMate</span>
            <span aria-hidden="true">·</span>
            <span>All-Island Sri Lanka Tourism</span>
            <span aria-hidden="true">·</span>
            <span>Beyond the Tourist Trail.</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setEditPhotosMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                editPhotosMode
                  ? 'bg-[#FF9F1C] text-[#071F42]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              {editPhotosMode ? 'Done Swapping Photos' : 'Swap Original Photos'}
              {customPhotoCount > 0 ? ` (${customPhotoCount})` : ''}
            </button>

            {customPhotoCount > 0 && (
              <button
                type="button"
                onClick={resetAllPhotos}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#EAF6FF]/85 hover:text-white border border-white/20 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Photos
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
