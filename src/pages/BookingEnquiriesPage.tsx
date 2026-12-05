import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BookingEnquiryRecord } from '../types/tourism';

export function BookingEnquiriesPage() {
  const { enquiryContext, clearEnquiryContext, submitEnquiry, enquiries, showToast, navigate } =
    useApp();

  const [enquiryTopic, setEnquiryTopic] = useState(
    enquiryContext?.referenceTitle ?? 'General Sri Lanka Tour Enquiry'
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [travelStartDate, setTravelStartDate] = useState('');
  const [durationDays, setDurationDays] = useState(enquiryContext?.duration ?? '');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [accommodationStyle, setAccommodationStyle] = useState('Boutique & Character');
  const [message, setMessage] = useState(enquiryContext?.customNotes ?? '');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestSubmitted, setLatestSubmitted] = useState<BookingEnquiryRecord | null>(null);

  useEffect(() => {
    if (enquiryContext) {
      setEnquiryTopic(enquiryContext.referenceTitle);
      if (enquiryContext.duration) setDurationDays(enquiryContext.duration);
      if (enquiryContext.customNotes) setMessage(enquiryContext.customNotes);
    }
  }, [enquiryContext]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!enquiryTopic.trim()) {
      setErrorMsg('Please specify which tour, transfer, or destination you are enquiring about.');
      return;
    }
    setErrorMsg('');

    const record = submitEnquiry({
      sourceType: enquiryContext?.sourceType ?? 'general',
      referenceTitle: enquiryTopic.trim(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      country: country.trim(),
      travelStartDate: travelStartDate || 'Flexible',
      durationDays: durationDays.trim() || 'Flexible',
      adults,
      children,
      accommodationStyle,
      message: message.trim(),
    });

    setLatestSubmitted(record);
    setFullName('');
    setEmail('');
    setPhone('');
    setCountry('');
    setMessage('');
    clearEnquiryContext();
  };

  const copyRecord = async (record: BookingEnquiryRecord) => {
    const text = [
      `LankaTrailMate Booking Enquiry (${record.id})`,
      `Subject: ${record.referenceTitle}`,
      `Traveler: ${record.fullName} (${record.email}${record.phone ? `, ${record.phone}` : ''})`,
      `Travel Start: ${record.travelStartDate} · Duration: ${record.durationDays}`,
      `Group: ${record.adults} Adults, ${record.children} Children`,
      `Accommodation Preference: ${record.accommodationStyle}`,
      record.message ? `Notes: ${record.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Enquiry ${record.id} copied to clipboard.`);
    } catch {
      showToast('Clipboard copy unavailable in this browser context.');
    }
  };

  return (
    <div className="pt-20 bg-white">
      {/* Header */}
      <section className="bg-[#071F42] text-white py-14 lg:py-18">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#EAF6FF]/85">Direct Availability &amp; Quotes</p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-tight">
            Booking Enquiries
          </h1>
          <p className="mt-3 text-base text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            Check availability and request a transparent, customized quote for any Sri Lanka day
            tour, round tour, experience, or private transfer—with zero mandatory account login.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            {latestSubmitted && (
              <div className="mb-8 p-6 rounded-xl bg-[#EAF6FF] border border-[#008FD5]/30">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D91]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Enquiry Saved Locally — Reference {latestSubmitted.id}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLatestSubmitted(null)}
                    aria-label="Dismiss confirmation"
                    className="text-[#071F42]/60 hover:text-[#071F42] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-2 text-sm text-[#071F42]/80">
                  We recorded your enquiry for <strong>{latestSubmitted.referenceTitle}</strong>. In
                  this frontend preview phase, enquiries are stored locally in your browser until
                  Firebase integration is activated.
                </p>
                <button
                  type="button"
                  onClick={() => copyRecord(latestSubmitted)}
                  className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#0B3D91] text-white rounded-md hover:bg-[#071F42] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Formatted Enquiry
                </button>
              </div>
            )}

            {enquiryContext && (
              <div className="mb-6 p-4 rounded-lg bg-[#EAF6FF]/70 border border-[#008FD5]/25 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0B3D91]">Selected Journey Context</p>
                  <p className="text-sm font-semibold text-[#071F42] mt-0.5">
                    {enquiryContext.referenceTitle}
                  </p>
                  {enquiryContext.routeSummary && (
                    <p className="text-xs text-[#071F42]/75 mt-0.5">{enquiryContext.routeSummary}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    clearEnquiryContext();
                    setEnquiryTopic('General Sri Lanka Tour Enquiry');
                  }}
                  className="text-xs font-semibold text-[#0B3D91] hover:underline shrink-0 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="border border-[#071F42]/12 rounded-xl p-6 sm:p-8 bg-white space-y-5"
            >
              <div>
                <label
                  htmlFor="enq-topic"
                  className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                >
                  Tour, Transfer, or Route of Interest *
                </label>
                <input
                  id="enq-topic"
                  type="text"
                  required
                  value={enquiryTopic}
                  onChange={(e) => setEnquiryTopic(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enq-name"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="enq-name"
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
                    htmlFor="enq-email"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enq-phone"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 / +1 / +94..."
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enq-country"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Country of Residence
                  </label>
                  <input
                    id="enq-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g., United Kingdom, France, Canada"
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enq-date"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Preferred Start Date
                  </label>
                  <input
                    id="enq-date"
                    type="date"
                    value={travelStartDate}
                    onChange={(e) => setTravelStartDate(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enq-duration"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Estimated Duration
                  </label>
                  <input
                    id="enq-duration"
                    type="text"
                    value={durationDays}
                    onChange={(e) => setDurationDays(e.target.value)}
                    placeholder="e.g., 1 Day, 7 Days, or Flexible"
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="enq-adults"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Adults
                  </label>
                  <input
                    id="enq-adults"
                    type="number"
                    min={1}
                    max={25}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md tabular-nums focus:border-[#008FD5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enq-children"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Children
                  </label>
                  <input
                    id="enq-children"
                    type="number"
                    min={0}
                    max={15}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md tabular-nums focus:border-[#008FD5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enq-stay"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Hotel Tier
                  </label>
                  <select
                    id="enq-stay"
                    value={accommodationStyle}
                    onChange={(e) => setAccommodationStyle(e.target.value)}
                    className="w-full h-11 px-3 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                  >
                    <option value="Transport & Guide Only">Transport &amp; Guide Only</option>
                    <option value="Boutique & Character">Boutique &amp; Character</option>
                    <option value="Comfort 4-Star">Comfort 4-Star</option>
                    <option value="Luxury & Heritage">Luxury &amp; Heritage</option>
                    <option value="Flexible / Advise Me">Flexible / Advise Me</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enq-message"
                  className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                >
                  Flight Timing, Pickup Hotel, or Special Requests
                </label>
                <textarea
                  id="enq-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your arrival airport time, places you want to prioritize, dietary needs, or pacing preferences..."
                  className="w-full p-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors cursor-pointer"
                >
                  Send Booking Enquiry
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

          {/* Right: Transparency Guidance & Local Saved Enquiries */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#EAF6FF]/65 border border-[#071F42]/10 rounded-xl p-6">
              <h2 className="font-display text-xl font-semibold text-[#071F42]">
                How Booking Enquiries Work
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-[#071F42]/80">
                <li>
                  <strong className="text-[#071F42]">01. Share Your Dates &amp; Preferences:</strong>{' '}
                  No online card payment or mandatory login is required to check availability.
                </li>
                <li>
                  <strong className="text-[#071F42]">02. Receive a Transparent Proposal:</strong>{' '}
                  Each itinerary is checked against seasonal weather, park access, and vehicle
                  availability before quoting.
                </li>
                <li>
                  <strong className="text-[#071F42]">03. Refine Until It Fits:</strong> Adjust
                  hotel styles, optional stops, or pace before confirming anything.
                </li>
              </ol>

              <button
                type="button"
                onClick={() => navigate('trip-planner')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3D91] hover:text-[#071F42] cursor-pointer"
              >
                Prefer a step-by-step route builder? Open Trip Planner
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Saved Enquiries in Current Browser */}
            <div className="border border-[#071F42]/12 rounded-xl p-6 bg-white">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-[#071F42]">
                  Your Recent Enquiries
                </h2>
                <span className="text-xs font-medium text-[#071F42]/60 tabular-nums">
                  {enquiries.length} saved locally
                </span>
              </div>

              {enquiries.length === 0 ? (
                <p className="mt-3 text-sm text-[#071F42]/65">
                  Enquiries you submit during this session will appear here with a reference code so
                  you can review or copy them anytime.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-[#071F42]/10">
                  {enquiries.slice(0, 5).map((rec) => (
                    <div key={rec.id} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#0B3D91] tabular-nums">{rec.id}</span>
                        <button
                          type="button"
                          onClick={() => copyRecord(rec)}
                          className="inline-flex items-center gap-1 text-[#071F42]/70 hover:text-[#071F42] cursor-pointer"
                        >
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          Copy
                        </button>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#071F42]">
                        {rec.referenceTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[#071F42]/70">
                        {rec.fullName} · {rec.travelStartDate} · {rec.adults} Adults
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
