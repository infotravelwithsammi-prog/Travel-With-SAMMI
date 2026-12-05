import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, RotateCcw } from 'lucide-react';
import { PLANNER_INTERESTS, SRI_LANKA_REGIONS, VEHICLE_CLASSES } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { BookingEnquiryRecord, SriLankaRegion } from '../types/tourism';

const SELECTABLE_REGIONS = SRI_LANKA_REGIONS.filter(
  (r): r is Exclude<SriLankaRegion, 'All Regions'> => r !== 'All Regions'
);

export function TripPlannerPage() {
  const { plannerDraft, setPlannerDraft, resetPlannerDraft, submitEnquiry, showToast, navigate } =
    useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<BookingEnquiryRecord | null>(null);

  const toggleRegion = (region: Exclude<SriLankaRegion, 'All Regions'>) => {
    setPlannerDraft((prev) => {
      const exists = prev.selectedRegions.includes(region);
      return {
        ...prev,
        selectedRegions: exists
          ? prev.selectedRegions.filter((r) => r !== region)
          : [...prev.selectedRegions, region],
      };
    });
  };

  const toggleInterest = (interest: string) => {
    setPlannerDraft((prev) => {
      const exists = prev.selectedInterests.includes(interest);
      return {
        ...prev,
        selectedInterests: exists
          ? prev.selectedInterests.filter((i) => i !== interest)
          : [...prev.selectedInterests, interest],
      };
    });
  };

  const handleNext = () => {
    if (step === 1 && plannerDraft.selectedRegions.length === 0) {
      setFormError('Select at least one Sri Lanka region so we can outline your route.');
      return;
    }
    setFormError('');
    setStep((prev) => (prev < 4 ? ((prev + 1) as 1 | 2 | 3 | 4) : prev));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleBack = () => {
    setFormError('');
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : prev));
  };

  const buildSummaryText = () => {
    return [
      `LankaTrailMate Tailor-Made Trip Brief`,
      `Regions: ${plannerDraft.selectedRegions.join(', ') || 'Open to suggestions'}`,
      `Interests: ${plannerDraft.selectedInterests.join(', ') || 'General discovery'}`,
      `Duration: ${plannerDraft.durationDays} Days`,
      `Preferred Start Date: ${plannerDraft.preferredStartDate || 'Flexible'}`,
      `Travel Pace: ${plannerDraft.pace}`,
      `Travelers: ${plannerDraft.adults} Adults, ${plannerDraft.children} Children`,
      `Accommodation Style: ${plannerDraft.accommodationStyle}`,
      `Preferred Vehicle: ${plannerDraft.vehiclePreference}`,
      plannerDraft.specialNotes ? `Notes: ${plannerDraft.specialNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      showToast('Trip summary copied to clipboard.');
    } catch {
      showToast('Unable to access clipboard in this browser context.');
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please provide a valid email address so we can send your custom proposal.');
      return;
    }
    setFormError('');

    const record = submitEnquiry({
      sourceType: 'tailor-made',
      referenceTitle: `Tailor-Made Sri Lanka Journey (${plannerDraft.durationDays} Days)`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      country: country.trim(),
      travelStartDate: plannerDraft.preferredStartDate || 'Flexible',
      durationDays: `${plannerDraft.durationDays} Days`,
      adults: plannerDraft.adults,
      children: plannerDraft.children,
      accommodationStyle: plannerDraft.accommodationStyle,
      selectedRegions: plannerDraft.selectedRegions,
      selectedInterests: plannerDraft.selectedInterests,
      vehiclePreference: plannerDraft.vehiclePreference,
      message: plannerDraft.specialNotes.trim() || buildSummaryText(),
    });
    setSubmittedRecord(record);
  };

  return (
    <div className="pt-20 bg-white">
      {/* Header */}
      <section className="bg-[#071F42] text-white py-14 lg:py-18">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#EAF6FF]/85">Bespoke Sri Lanka Route Builder</p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-tight">
            Tailor-Made Trip Planner
          </h1>
          <p className="mt-3 text-base text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            Build your ideal Sri Lanka itinerary step by step. Every tailor-made plan receives a
            custom day-by-day proposal and transparent Price on Request quotation.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        {submittedRecord ? (
          <div className="max-w-2xl mx-auto border border-[#008FD5]/30 bg-[#EAF6FF]/50 rounded-xl p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D91]">
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Tailor-Made Trip Brief Recorded</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#071F42]">
              Thank you, {submittedRecord.fullName}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#071F42]/80 leading-relaxed">
              Your bespoke Sri Lanka trip brief has been saved with reference{' '}
              <strong className="tabular-nums text-[#071F42]">{submittedRecord.id}</strong>. Because
              this initial phase runs locally in your browser preview without a live backend yet,
              you can also copy your formatted itinerary summary below or inspect it anytime under
              Booking Enquiries.
            </p>

            <div className="mt-6 bg-white border border-[#071F42]/10 rounded-lg p-5 text-sm text-[#071F42]/85 space-y-2">
              <div>
                <strong>Duration:</strong> {submittedRecord.durationDays} ·{' '}
                <strong>Start:</strong> {submittedRecord.travelStartDate}
              </div>
              <div>
                <strong>Regions:</strong> {submittedRecord.selectedRegions?.join(', ')}
              </div>
              <div>
                <strong>Travelers:</strong> {submittedRecord.adults} Adults
                {submittedRecord.children > 0 ? `, ${submittedRecord.children} Children` : ''}
              </div>
              <div>
                <strong>Vehicle &amp; Stay Style:</strong> {submittedRecord.vehiclePreference} ·{' '}
                {submittedRecord.accommodationStyle}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#0B3D91] text-white rounded-md hover:bg-[#071F42] transition-colors cursor-pointer"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copy Trip Summary
              </button>
              <button
                type="button"
                onClick={() => navigate('booking-enquiries')}
                className="px-4 py-2.5 text-sm font-semibold text-[#071F42] bg-white border border-[#071F42]/15 rounded-md hover:border-[#0B3D91] cursor-pointer"
              >
                View Saved Enquiries
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRecord(null);
                  setStep(1);
                }}
                className="px-4 py-2.5 text-sm font-medium text-[#0B3D91] hover:underline cursor-pointer"
              >
                Plan Another Route
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: 4-Step Interactive Wizard */}
            <div className="lg:col-span-8">
              {/* Step Indicator */}
              <div className="grid grid-cols-4 gap-2 mb-8">
                {[
                  { num: 1, label: 'Regions & Style' },
                  { num: 2, label: 'Dates & Pace' },
                  { num: 3, label: 'Group & Comfort' },
                  { num: 4, label: 'Review & Send' },
                ].map((s) => {
                  const isCurrent = step === s.num;
                  const isDone = step > s.num;
                  return (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => {
                        if (s.num <= step) setStep(s.num as 1 | 2 | 3 | 4);
                      }}
                      className={`text-left pb-3 border-b-2 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'border-[#FF9F1C] text-[#071F42]'
                          : isDone
                            ? 'border-[#008FD5] text-[#0B3D91]'
                            : 'border-[#071F42]/12 text-[#071F42]/45'
                      }`}
                    >
                      <div className="text-xs font-semibold tabular-nums">0{s.num}.</div>
                      <div className="text-xs sm:text-sm font-semibold mt-0.5 truncate">
                        {s.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              {formError && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {formError}
                </div>
              )}

              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                      01. Which Sri Lankan regions call to you?
                    </h2>
                    <p className="mt-1.5 text-sm text-[#071F42]/70">
                      Select one or more regions—we’ll sequence them geographically to minimize
                      unnecessary driving.
                    </p>
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SELECTABLE_REGIONS.map((region) => {
                        const selected = plannerDraft.selectedRegions.includes(region);
                        return (
                          <button
                            key={region}
                            type="button"
                            onClick={() => toggleRegion(region)}
                            aria-pressed={selected}
                            className={`flex items-center justify-between p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#EAF6FF] border-[#008FD5] text-[#071F42]'
                                : 'bg-white border-[#071F42]/12 text-[#071F42]/80 hover:border-[#0B3D91]/40'
                            }`}
                          >
                            <span className="text-sm font-semibold">{region}</span>
                            <span
                              className={`w-5 h-5 rounded-sm flex items-center justify-center border ${
                                selected
                                  ? 'bg-[#008FD5] border-[#008FD5] text-white'
                                  : 'border-[#071F42]/25'
                              }`}
                            >
                              {selected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#071F42]">
                      What experiences matter most on this trip?
                    </h3>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PLANNER_INTERESTS.map((interest) => {
                        const selected = plannerDraft.selectedInterests.includes(interest);
                        return (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => toggleInterest(interest)}
                            aria-pressed={selected}
                            className={`flex items-center justify-between px-4 py-3 rounded-md border text-left text-sm transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#071F42] border-[#071F42] text-white font-medium'
                                : 'bg-white border-[#071F42]/12 text-[#071F42]/80 hover:border-[#0B3D91]/40'
                            }`}
                          >
                            <span>{interest}</span>
                            {selected && <Check className="w-4 h-4 text-[#FF9F1C]" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                      02. Timing, Trip Length &amp; Travel Rhythm
                    </h2>
                    <p className="mt-1.5 text-sm text-[#071F42]/70">
                      Approximate dates are completely fine—we use them to recommend the sunniest
                      coast and quietest wildlife windows.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="planner-start-date"
                        className="block text-xs font-semibold text-[#071F42]/75 mb-2"
                      >
                        Preferred Arrival Date (Optional)
                      </label>
                      <input
                        id="planner-start-date"
                        type="date"
                        value={plannerDraft.preferredStartDate}
                        onChange={(e) =>
                          setPlannerDraft((prev) => ({
                            ...prev,
                            preferredStartDate: e.target.value,
                          }))
                        }
                        className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md bg-white text-[#071F42] focus:border-[#008FD5]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-duration"
                        className="block text-xs font-semibold text-[#071F42]/75 mb-2"
                      >
                        Ideal Duration:{' '}
                        <span className="text-[#0B3D91] tabular-nums">
                          {plannerDraft.durationDays} Days
                        </span>
                      </label>
                      <input
                        id="planner-duration"
                        type="range"
                        min={3}
                        max={21}
                        value={plannerDraft.durationDays}
                        onChange={(e) =>
                          setPlannerDraft((prev) => ({
                            ...prev,
                            durationDays: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#008FD5] mt-2"
                      />
                      <div className="flex justify-between text-xs text-[#071F42]/55 tabular-nums mt-1">
                        <span>3 Days</span>
                        <span>10 Days</span>
                        <span>21 Days</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#071F42]/75 mb-3">
                      Preferred Daily Pace
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(
                        [
                          {
                            id: 'Slow & Scenic',
                            desc: 'Fewer hotel changes, unhurried mornings, deeper regional stays.',
                          },
                          {
                            id: 'Balanced Explorer',
                            desc: 'Comfortable blend of iconic landmarks, backroads, and rest.',
                          },
                          {
                            id: 'Active & Comprehensive',
                            desc: 'Maximize landscapes, hikes, safaris, and heritage stops.',
                          },
                        ] as const
                      ).map((opt) => {
                        const active = plannerDraft.pace === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setPlannerDraft((prev) => ({ ...prev, pace: opt.id }))
                            }
                            className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#EAF6FF] border-[#008FD5] text-[#071F42]'
                                : 'bg-white border-[#071F42]/12 text-[#071F42]/80 hover:border-[#0B3D91]/40'
                            }`}
                          >
                            <div className="text-sm font-semibold">{opt.id}</div>
                            <p className="mt-1.5 text-xs text-[#071F42]/70 leading-relaxed">
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                      03. Travelers, Accommodation &amp; Vehicle Comfort
                    </h2>
                    <p className="mt-1.5 text-sm text-[#071F42]/70">
                      Help us size your private vehicle and tailor hotel recommendations.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-4 border border-[#071F42]/12 rounded-lg flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-[#071F42]">Adults</div>
                        <div className="text-xs text-[#071F42]/60">Age 12+</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setPlannerDraft((prev) => ({
                              ...prev,
                              adults: Math.max(1, prev.adults - 1),
                            }))
                          }
                          aria-label="Decrease adults"
                          className="w-9 h-9 rounded-md border border-[#071F42]/20 text-[#071F42] font-semibold hover:bg-[#EAF6FF] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums">
                          {plannerDraft.adults}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPlannerDraft((prev) => ({
                              ...prev,
                              adults: Math.min(20, prev.adults + 1),
                            }))
                          }
                          aria-label="Increase adults"
                          className="w-9 h-9 rounded-md border border-[#071F42]/20 text-[#071F42] font-semibold hover:bg-[#EAF6FF] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="p-4 border border-[#071F42]/12 rounded-lg flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-[#071F42]">Children</div>
                        <div className="text-xs text-[#071F42]/60">Under 12</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setPlannerDraft((prev) => ({
                              ...prev,
                              children: Math.max(0, prev.children - 1),
                            }))
                          }
                          aria-label="Decrease children"
                          className="w-9 h-9 rounded-md border border-[#071F42]/20 text-[#071F42] font-semibold hover:bg-[#EAF6FF] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums">
                          {plannerDraft.children}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPlannerDraft((prev) => ({
                              ...prev,
                              children: Math.min(12, prev.children + 1),
                            }))
                          }
                          aria-label="Increase children"
                          className="w-9 h-9 rounded-md border border-[#071F42]/20 text-[#071F42] font-semibold hover:bg-[#EAF6FF] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#071F42]/75 mb-3">
                      Accommodation Style
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(
                        [
                          'Boutique & Character',
                          'Comfort 4-Star',
                          'Luxury & Heritage',
                          'Flexible / Advise Me',
                        ] as const
                      ).map((style) => (
                        <button
                          key={style}
                          type="button"
                          onClick={() =>
                            setPlannerDraft((prev) => ({ ...prev, accommodationStyle: style }))
                          }
                          className={`px-4 py-3 rounded-md border text-left text-sm font-medium transition-colors cursor-pointer ${
                            plannerDraft.accommodationStyle === style
                              ? 'bg-[#EAF6FF] border-[#008FD5] text-[#071F42] font-semibold'
                              : 'bg-white border-[#071F42]/12 text-[#071F42]/80 hover:border-[#0B3D91]/40'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="planner-vehicle"
                      className="block text-xs font-semibold text-[#071F42]/75 mb-2"
                    >
                      Private Vehicle Preference
                    </label>
                    <select
                      id="planner-vehicle"
                      value={plannerDraft.vehiclePreference}
                      onChange={(e) =>
                        setPlannerDraft((prev) => ({
                          ...prev,
                          vehiclePreference: e.target.value,
                        }))
                      }
                      className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md bg-white text-[#071F42] focus:border-[#008FD5]"
                    >
                      {VEHICLE_CLASSES.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name} — {v.passengerCapacity}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="planner-notes"
                      className="block text-xs font-semibold text-[#071F42]/75 mb-2"
                    >
                      Special Requests, Celebrations, or Must-See Places (Optional)
                    </label>
                    <textarea
                      id="planner-notes"
                      rows={3}
                      value={plannerDraft.specialNotes}
                      onChange={(e) =>
                        setPlannerDraft((prev) => ({ ...prev, specialNotes: e.target.value }))
                      }
                      placeholder="e.g., Vegetarian meals, sunrise hike at Pidurangala, quiet beaches, or scenic train luggage support..."
                      className="w-full p-3.5 text-sm border border-[#071F42]/15 rounded-md bg-white text-[#071F42] focus:border-[#008FD5]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <form onSubmit={handleFinalSubmit} className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                      04. Your Contact Details for the Bespoke Proposal
                    </h2>
                    <p className="mt-1.5 text-sm text-[#071F42]/70">
                      No login or payment required. Share where we should send your custom itinerary
                      outline and Price on Request quote.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="planner-name"
                        className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="planner-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-email"
                        className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="planner-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-phone"
                        className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                      >
                        Phone or WhatsApp (Optional)
                      </label>
                      <input
                        id="planner-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+44 / +1 / +94..."
                        className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-country"
                        className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                      >
                        Country of Residence (Optional)
                      </label>
                      <input
                        id="planner-country"
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g., United Kingdom, Germany, Australia"
                        className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#071F42]/10">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#071F42] border border-[#071F42]/15 rounded-md hover:bg-[#EAF6FF] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors cursor-pointer"
                    >
                      Submit Tailor-Made Enquiry
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}

              {/* Footer Controls for Steps 1–3 */}
              {step < 4 && (
                <div className="mt-10 pt-6 border-t border-[#071F42]/10 flex items-center justify-between gap-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#071F42] border border-[#071F42]/15 rounded-md hover:bg-[#EAF6FF] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      Previous Step
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={resetPlannerDraft}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#071F42]/60 hover:text-[#071F42] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Reset Selections
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0B3D91] text-white rounded-md hover:bg-[#071F42] transition-colors cursor-pointer"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Right: Live Itinerary Summary Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#EAF6FF]/65 border border-[#071F42]/12 rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#071F42]/10">
                <h3 className="font-display text-lg font-semibold text-[#071F42]">
                  Your Live Trip Summary
                </h3>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B3D91] hover:text-[#071F42] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy
                </button>
              </div>

              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#071F42]/60">Selected Regions</dt>
                  <dd className="mt-1 text-[#071F42] font-medium">
                    {plannerDraft.selectedRegions.length > 0
                      ? plannerDraft.selectedRegions.join(' · ')
                      : 'None selected yet'}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#071F42]/60">Interests</dt>
                  <dd className="mt-1 text-[#071F42]/85">
                    {plannerDraft.selectedInterests.length > 0
                      ? plannerDraft.selectedInterests.join(' · ')
                      : 'Flexible discovery'}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#071F42]/10">
                  <div>
                    <dt className="text-xs font-semibold text-[#071F42]/60">Duration</dt>
                    <dd className="mt-0.5 font-semibold text-[#071F42] tabular-nums">
                      {plannerDraft.durationDays} Days
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#071F42]/60">Start Date</dt>
                    <dd className="mt-0.5 font-medium text-[#071F42] tabular-nums">
                      {plannerDraft.preferredStartDate || 'Flexible'}
                    </dd>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <dt className="text-xs font-semibold text-[#071F42]/60">Travelers</dt>
                    <dd className="mt-0.5 font-medium text-[#071F42] tabular-nums">
                      {plannerDraft.adults} Adults
                      {plannerDraft.children > 0 ? `, ${plannerDraft.children} Kids` : ''}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#071F42]/60">Pace</dt>
                    <dd className="mt-0.5 font-medium text-[#071F42]">{plannerDraft.pace}</dd>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#071F42]/10">
                  <dt className="text-xs font-semibold text-[#071F42]/60">Stay &amp; Vehicle</dt>
                  <dd className="mt-0.5 text-[#071F42]/85">
                    {plannerDraft.accommodationStyle} · {plannerDraft.vehiclePreference}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 pt-4 border-t border-[#071F42]/10 text-xs text-[#071F42]/70 leading-relaxed">
                <strong className="text-[#071F42]">Price on Request:</strong> Every bespoke route is
                priced directly on request with no upfront payment or obligation.
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
