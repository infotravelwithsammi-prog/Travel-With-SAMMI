import React from 'react';
import { Camera, Check, X } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { TourCatalogPage } from './pages/TourCatalogPage';
import { PrivateTransfersPage } from './pages/PrivateTransfersPage';
import { TripPlannerPage } from './pages/TripPlannerPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { TourDetailsPage } from './pages/TourDetailsPage';
import { BookingEnquiriesPage } from './pages/BookingEnquiriesPage';

function AppShell() {
  const { currentPage, editPhotosMode, setEditPhotosMode, toastMessage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'destinations':
        return <DestinationsPage />;
      case 'day-tours':
        return <TourCatalogPage category="day-tour" />;
      case 'round-tours':
        return <TourCatalogPage category="round-tour" />;
      case 'experiences':
        return <TourCatalogPage category="experience" />;
      case 'private-transfers':
        return <PrivateTransfersPage />;
      case 'trip-planner':
        return <TripPlannerPage />;
      case 'about':
        return <AboutPage />;
      case 'blog':
        return <BlogPage />;
      case 'contact':
        return <ContactPage />;
      case 'tour-details':
        return <TourDetailsPage />;
      case 'booking-enquiries':
        return <BookingEnquiriesPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071F42]">
      <Navbar />

      <main className="flex-1">{renderPage()}</main>

      <Footer />

      {/* Active Photo-Swap Mode Utility Bar (only visible when explicitly toggled on) */}
      {editPhotosMode && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] bg-[#071F42] text-white border border-[#FF9F1C] rounded-lg shadow-xl px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <Camera className="w-4 h-4 text-[#FF9F1C] shrink-0" aria-hidden="true" />
            <span>
              <strong>Photo Swap Mode Active:</strong> Click any highlighted photo to upload your
              original Sri Lanka travel photography.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setEditPhotosMode(false)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            Done
          </button>
        </div>
      )}

      {/* Lightweight Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#071F42] text-white border border-white/15 rounded-lg shadow-lg px-4 py-3 flex items-center gap-2.5 text-sm"
        >
          <Check className="w-4 h-4 text-[#FF9F1C] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
