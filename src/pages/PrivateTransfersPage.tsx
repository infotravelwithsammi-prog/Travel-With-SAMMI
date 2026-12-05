import React, { useMemo, useState } from 'react';
import { ArrowRight, Car, MapPin } from 'lucide-react';
import { GENERATED_IMAGES, TRANSFER_ROUTES, VEHICLE_CLASSES } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { SriLankaRegion } from '../types/tourism';
import { EditablePhoto } from '../components/EditablePhoto';

export function PrivateTransfersPage() {
  const { openEnquiryWithContext } = useApp();
  const [corridorFilter, setCorridorFilter] = useState<SriLankaRegion>('All Regions');
  const [customOrigin, setCustomOrigin] = useState('');
  const [customDest, setCustomDest] = useState('');
  const [customVehicle, setCustomVehicle] = useState(VEHICLE_CLASSES[0].name);
  const [customError, setCustomError] = useState('');

  const corridorOptions: SriLankaRegion[] = [
    'All Regions',
    'Cultural Triangle',
    'Central Highlands',
    'South Coast',
    'Wildlife & Wilderness',
    'East Coast',
    'Northern Heritage',
  ];

  const filteredRoutes = useMemo(() => {
    if (corridorFilter === 'All Regions') return TRANSFER_ROUTES;
    return TRANSFER_ROUTES.filter((r) => r.regionCorridor === corridorFilter);
  }, [corridorFilter]);

  const handleCustomRouteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customOrigin.trim() || !customDest.trim()) {
      setCustomError('Please enter both a pickup location and a destination in Sri Lanka.');
      return;
    }
    setCustomError('');
    openEnquiryWithContext({
      sourceType: 'transfer',
      referenceTitle: `Private Transfer: ${customOrigin.trim()} to ${customDest.trim()}`,
      routeSummary: `${customOrigin.trim()} → ${customDest.trim()} (${customVehicle})`,
      customNotes: `Preferred vehicle class: ${customVehicle}`,
    });
  };

  return (
    <div className="pt-20 bg-white">
      {/* Header Band */}
      <section className="bg-[#071F42] text-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#EAF6FF]/85">
              Airport &amp; Island-Wide Chauffeur Service
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-tight">
              Private Transfers Across Sri Lanka
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
              Door-to-door air-conditioned private vehicles connecting Bandaranaike International
              Airport (CMB), hotels, highland train stations, and coastal retreats—with optional
              scenic stops along the way.
            </p>
          </div>
          <div className="lg:col-span-5">
            <EditablePhoto
              slotId="transfers-hero"
              slotLabel="Private Transfers Scenic Route"
              defaultSrc={GENERATED_IMAGES.galleFort}
              alt="Scenic Sri Lankan coastal corridor served by private chauffeur transfers"
              className="aspect-[16/10] rounded-lg border border-white/15"
            />
          </div>
        </div>
      </section>

      {/* Custom Point-to-Point Transfer Quote Bar */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 -mt-8 relative z-10">
        <div className="bg-white border border-[#071F42]/12 rounded-xl shadow-[0_14px_40px_rgba(7,31,66,0.09)] p-6">
          <h2 className="font-display text-xl font-semibold text-[#071F42]">
            Request a Custom Point-to-Point Transfer
          </h2>
          <p className="text-xs text-[#071F42]/65 mt-1">
            All private transfers are quoted transparently on request based on route, vehicle class,
            and optional sightseeing detours.
          </p>

          <form
            onSubmit={handleCustomRouteSubmit}
            className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
          >
            <div className="lg:col-span-3">
              <label
                htmlFor="tr-origin"
                className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
              >
                Pickup Location
              </label>
              <input
                id="tr-origin"
                type="text"
                value={customOrigin}
                onChange={(e) => setCustomOrigin(e.target.value)}
                placeholder="e.g., CMB Airport or Colombo"
                className="w-full h-11 px-3.5 text-sm bg-[#EAF6FF]/40 border border-[#071F42]/15 rounded-md focus:bg-white focus:border-[#008FD5]"
              />
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="tr-dest"
                className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
              >
                Drop-Off Destination
              </label>
              <input
                id="tr-dest"
                type="text"
                value={customDest}
                onChange={(e) => setCustomDest(e.target.value)}
                placeholder="e.g., Sigiriya, Ella, or Mirissa"
                className="w-full h-11 px-3.5 text-sm bg-[#EAF6FF]/40 border border-[#071F42]/15 rounded-md focus:bg-white focus:border-[#008FD5]"
              />
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="tr-vehicle"
                className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
              >
                Preferred Vehicle Class
              </label>
              <select
                id="tr-vehicle"
                value={customVehicle}
                onChange={(e) => setCustomVehicle(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-[#EAF6FF]/40 border border-[#071F42]/15 rounded-md focus:bg-white focus:border-[#008FD5]"
              >
                {VEHICLE_CLASSES.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.name} ({v.passengerCapacity})
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <button
                type="submit"
                className="w-full h-11 inline-flex items-center justify-center gap-2 px-4 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Check Availability
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          {customError && (
            <p role="alert" className="mt-3 text-xs font-medium text-red-700">
              {customError}
            </p>
          )}
        </div>
      </section>

      {/* Popular Transfer Corridors */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#008FD5]">Common Island Corridors</p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#071F42]">
              Key Transfer Routes &amp; Scenic Detours
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {corridorOptions.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCorridorFilter(c)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  corridorFilter === c
                    ? 'bg-[#071F42] text-white'
                    : 'bg-[#EAF6FF]/60 text-[#071F42]/80 hover:bg-[#EAF6FF]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#071F42]/10 border-y border-[#071F42]/10">
          {filteredRoutes.map((route) => (
            <div
              key={route.id}
              className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
            >
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#0B3D91]">
                  {route.regionCorridor} · Approx. {route.distanceKm} km · {route.estimatedDriveTime}
                </p>
                <h3 className="mt-1.5 font-sans text-base font-semibold text-[#071F42] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#008FD5] shrink-0" aria-hidden="true" />
                  <span>
                    {route.origin} → {route.destination}
                  </span>
                </h3>
                <p className="mt-1.5 text-sm text-[#071F42]/75">{route.routeNotes}</p>
              </div>

              <div className="lg:col-span-4">
                <div className="text-xs font-semibold text-[#071F42]/60">
                  Optional En-Route Stops
                </div>
                <p className="mt-1 text-sm text-[#071F42]/85">
                  {route.optionalStops.join(' · ')}
                </p>
              </div>

              <div className="lg:col-span-3 flex items-center lg:justify-end gap-4">
                <div className="text-xs text-left lg:text-right">
                  <div className="font-semibold text-[#071F42]">Price on Request</div>
                  <div className="text-[#071F42]/60">Private Vehicle</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryWithContext({
                      sourceType: 'transfer',
                      referenceTitle: `Private Transfer: ${route.origin} to ${route.destination}`,
                      region: route.regionCorridor,
                      routeSummary: `${route.origin} → ${route.destination} (Approx. ${route.estimatedDriveTime})`,
                    })
                  }
                  className="px-4 py-2.5 text-xs font-semibold bg-[#0B3D91] text-white rounded-md hover:bg-[#071F42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vehicle Classes */}
      <section className="bg-[#EAF6FF]/65 border-t border-[#071F42]/10 py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#0B3D91]">Fleet Categories</p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#071F42]">
              Vehicle Classes Matched to Your Group &amp; Luggage
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#071F42]/75">
              Choose the right vehicle size for comfortable mountain climbs, coastal expressways,
              and safe luggage storage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VEHICLE_CLASSES.map((veh) => (
              <div
                key={veh.id}
                className="bg-white border border-[#071F42]/10 rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#008FD5]">
                    <span className="inline-flex items-center gap-1.5">
                      <Car className="w-4 h-4" aria-hidden="true" />
                      {veh.passengerCapacity}
                    </span>
                    <span className="text-[#071F42]/60">Price on Request</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#071F42]">
                    {veh.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#071F42]/75">{veh.idealFor}</p>
                  <p className="mt-3 text-xs font-medium text-[#071F42]/80">
                    Luggage: {veh.luggageGuidance}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[#071F42]/10 space-y-2 text-sm text-[#071F42]/80">
                    {veh.comfortNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openEnquiryWithContext({
                      sourceType: 'transfer',
                      referenceTitle: `Private Transfer Enquiry (${veh.name})`,
                      customNotes: `Preferred Vehicle Class: ${veh.name} (${veh.passengerCapacity})`,
                    })
                  }
                  className="mt-6 w-full py-2.5 px-4 text-xs font-semibold bg-[#EAF6FF] text-[#0B3D91] rounded-md hover:bg-[#0B3D91] hover:text-white transition-colors cursor-pointer"
                >
                  Enquire for {veh.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
