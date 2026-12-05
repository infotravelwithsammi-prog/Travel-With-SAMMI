import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageId } from '../types/tourism';

export function Navbar() {
  const { currentPage, navigate } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [toursMenuOpen, setToursMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isHomeOverlay = currentPage === 'home' && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setToursMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setToursMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNav = (page: PageId) => {
    setToursMenuOpen(false);
    setMobileOpen(false);
    navigate(page);
  };

  const isToursActive =
    currentPage === 'day-tours' ||
    currentPage === 'round-tours' ||
    currentPage === 'private-transfers' ||
    currentPage === 'tour-details';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isHomeOverlay
          ? 'bg-[#071F42]/55 backdrop-blur-md text-white border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md text-[#071F42] border-b border-[#071F42]/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl sm:text-[22px] font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:rounded-sm"
        >
          LankaTrailMate
        </button>

        {/* Zone 2: 5 concise single-line text links with Tours dropdown */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => handleNav('destinations')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              currentPage === 'destinations'
                ? 'border-[#FF9F1C]'
                : 'border-transparent hover:border-current/40'
            }`}
          >
            Destinations
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setToursMenuOpen((prev) => !prev)}
              aria-expanded={toursMenuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                isToursActive
                  ? 'border-[#FF9F1C]'
                  : 'border-transparent hover:border-current/40'
              }`}
            >
              Tours
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  toursMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {toursMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-64 rounded-lg bg-white text-[#071F42] border border-[#071F42]/10 shadow-lg py-2 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNav('day-tours')}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#EAF6FF] transition-colors cursor-pointer"
                >
                  <div className="text-sm font-semibold text-[#071F42]">Day Tours</div>
                  <div className="text-xs text-[#071F42]/65 mt-0.5">
                    Focused single-day regional explorations
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNav('round-tours')}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#EAF6FF] transition-colors cursor-pointer"
                >
                  <div className="text-sm font-semibold text-[#071F42]">Round Tours</div>
                  <div className="text-xs text-[#071F42]/65 mt-0.5">
                    Multi-day private circuits across Sri Lanka
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNav('private-transfers')}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#EAF6FF] transition-colors cursor-pointer"
                >
                  <div className="text-sm font-semibold text-[#071F42]">Private Transfers</div>
                  <div className="text-xs text-[#071F42]/65 mt-0.5">
                    Airport and point-to-point chauffeur travel
                  </div>
                </button>
                <div className="my-1.5 border-t border-[#071F42]/10" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNav('booking-enquiries')}
                  className="w-full text-left px-4 py-2 hover:bg-[#EAF6FF] text-xs font-semibold text-[#0B3D91] transition-colors cursor-pointer"
                >
                  Booking Enquiries
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('experiences')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              currentPage === 'experiences'
                ? 'border-[#FF9F1C]'
                : 'border-transparent hover:border-current/40'
            }`}
          >
            Experiences
          </button>

          <button
            type="button"
            onClick={() => handleNav('blog')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              currentPage === 'blog'
                ? 'border-[#FF9F1C]'
                : 'border-transparent hover:border-current/40'
            }`}
          >
            Travel Blog
          </button>

          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              currentPage === 'about'
                ? 'border-[#FF9F1C]'
                : 'border-transparent hover:border-current/40'
            }`}
          >
            About Us
          </button>
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('trip-planner')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Plan My Trip
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md hover:bg-current/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer covering all public pages */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#071F42] border-t border-[#071F42]/10 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-6 py-5 space-y-1">
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'destinations', label: 'Destinations' },
                { id: 'day-tours', label: 'Day Tours' },
                { id: 'round-tours', label: 'Round Tours' },
                { id: 'experiences', label: 'Experiences' },
                { id: 'private-transfers', label: 'Private Transfers' },
                { id: 'trip-planner', label: 'Tailor-Made Trip Planner' },
                { id: 'blog', label: 'Travel Blog' },
                { id: 'about', label: 'About Us' },
                { id: 'contact', label: 'Contact Us' },
                { id: 'booking-enquiries', label: 'Booking Enquiries' },
              ] as { id: PageId; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors cursor-pointer ${
                  currentPage === item.id
                    ? 'bg-[#EAF6FF] text-[#0B3D91] font-semibold'
                    : 'text-[#071F42] hover:bg-[#EAF6FF]/60'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4">
              <button
                type="button"
                onClick={() => handleNav('trip-planner')}
                className="w-full py-3 px-4 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors cursor-pointer"
              >
                Plan My Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
