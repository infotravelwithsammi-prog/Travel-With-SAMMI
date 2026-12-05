import React from 'react';
import { ArrowRight, Camera } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { EditablePhoto } from '../components/EditablePhoto';

export function AboutPage() {
  const { navigate, setEditPhotosMode } = useApp();

  return (
    <div className="pt-20 bg-white">
      {/* Editorial Hero */}
      <section className="bg-[#071F42] text-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#EAF6FF]/85">About LankaTrailMate</p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-tight max-w-3xl">
            Beyond the Tourist Trail.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            LankaTrailMate is dedicated to thoughtful, all-island Sri Lanka travel—connecting
            international guests with scenic backroads, unhurried cultural heritage, and dependable
            private ground logistics.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6">
            <EditablePhoto
              slotId="about-founder-story"
              slotLabel="About Us — Original Sri Lanka Travel Photograph"
              defaultSrc={GENERATED_IMAGES.kandyLake}
              alt="Serene dusk reflection of Kandy Lake framed by Sri Lankan hills"
              className="w-full h-full min-h-[340px] rounded-xl border border-[#071F42]/10"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-[#008FD5]">Our Philosophy</p>
            <h2 className="font-display text-3xl font-semibold text-[#071F42]">
              An Island Best Experienced Slowly and Privately
            </h2>
            <p className="text-base text-[#071F42]/80 leading-relaxed">
              Sri Lanka packs remarkable diversity into a compact island: ancient stone kingdoms in
              the dry zone, cool mountain tea estates in the central hills, quiet national park
              lagoons, colonial coastal ramparts, and distinct northern traditions.
            </p>
            <p className="text-base text-[#071F42]/80 leading-relaxed">
              Too many visitors spend their trip rushing between highway stops. LankaTrailMate
              focuses on realistic driving distances, well-timed morning visits, private vehicles,
              and honest local recommendations so every day feels spacious rather than scripted.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('trip-planner')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors cursor-pointer"
              >
                Start Planning Your Journey
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-5 py-3 text-sm font-semibold text-[#0B3D91] border border-[#0B3D91]/25 rounded-md hover:bg-[#EAF6FF] transition-colors cursor-pointer"
              >
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Credentials & Editable Photography Notice (Zero Fabricated Claims) */}
      <section className="bg-[#EAF6FF]/60 border-y border-[#071F42]/10 py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#071F42]">
                Verified Credentials &amp; Business Details
              </h2>
              <p className="text-sm sm:text-base text-[#071F42]/80 leading-relaxed">
                We believe travel agencies should publish only genuine, verifiable credentials. This
                section is reserved for your official business registration details, Sri Lanka
                Tourism Development Authority (SLTDA) registration number, office address, and team
                biographies once finalized.
              </p>

              <dl className="mt-5 divide-y divide-[#071F42]/10 border-y border-[#071F42]/10 text-sm">
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#071F42]/65">Brand Name</dt>
                  <dd className="font-semibold text-[#071F42]">LankaTrailMate</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#071F42]/65">Destination Coverage</dt>
                  <dd className="font-semibold text-[#071F42]">All-Island Sri Lanka</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#071F42]/65">Official Registration / License</dt>
                  <dd className="text-[#071F42]/70">To be added upon launch verification</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#071F42]/65">Verified Guest Reviews</dt>
                  <dd className="text-[#071F42]/70">Published only from confirmed travelers</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#071F42]/12 rounded-xl p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#008FD5]">Original Travel Photography</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#071F42]">
                  Preview Your Own Photographs Live on Every Page
                </h3>
                <p className="mt-3 text-sm text-[#071F42]/80 leading-relaxed">
                  Every hero banner, destination frame, tour card, and editorial image across
                  LankaTrailMate is an editable photo slot. Turn on Photo Swap Mode to upload your
                  original Sri Lanka photography directly from your device and preview how your work
                  looks in context.
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setEditPhotosMode(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0B3D91] text-white rounded-md hover:bg-[#071F42] transition-colors cursor-pointer"
                >
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  Activate Photo Swap Mode
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
