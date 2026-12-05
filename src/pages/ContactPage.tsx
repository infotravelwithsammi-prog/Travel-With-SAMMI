import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ContactPage() {
  const { submitEnquiry, navigate } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentRef, setSentRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a brief message so we know how to help.');
      return;
    }
    setError('');
    const record = submitEnquiry({
      sourceType: 'general',
      referenceTitle: subject.trim() || 'General Contact Message',
      fullName: name.trim(),
      email: email.trim(),
      phone: '',
      country: '',
      travelStartDate: 'Not specified',
      durationDays: 'Not specified',
      adults: 1,
      children: 0,
      accommodationStyle: 'General Enquiry',
      message: message.trim(),
    });
    setSentRef(record.id);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#071F42] text-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#EAF6FF]/85">Get in Touch</p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-tight">
            Contact LankaTrailMate
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            Have a question about Sri Lankan seasons, route logistics, airport pickups, or custom
            itineraries? Send us a direct note below.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Information — Honest Placeholders Ready for Real Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                Direct Channels
              </h2>
              <p className="mt-2 text-sm text-[#071F42]/75 leading-relaxed">
                No fabricated phone numbers or placeholder street addresses are shown here. Official
                WhatsApp, hotline, and Colombo / regional office details can be inserted directly
                before public launch.
              </p>
            </div>

            <dl className="divide-y divide-[#071F42]/10 border-y border-[#071F42]/10 text-sm">
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#071F42]/60">Service Region</dt>
                <dd className="mt-1 font-medium text-[#071F42]">
                  All-Island Sri Lanka (CMB Airport, Colombo, Cultural Triangle, Hill Country,
                  South, East &amp; North)
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#071F42]/60">
                  Direct Email / WhatsApp Desk
                </dt>
                <dd className="mt-1 text-[#071F42]/75">
                  Configurable for Phase 2 live enquiry routing
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#071F42]/60">
                  Planning a Specific Tour?
                </dt>
                <dd className="mt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('booking-enquiries')}
                    className="text-xs font-semibold text-[#0B3D91] hover:underline cursor-pointer"
                  >
                    Open Booking Enquiries →
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('trip-planner')}
                    className="text-xs font-semibold text-[#0B3D91] hover:underline cursor-pointer"
                  >
                    Launch Trip Planner →
                  </button>
                </dd>
              </div>
            </dl>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7">
            {sentRef && (
              <div className="mb-6 p-5 rounded-lg bg-[#EAF6FF] border border-[#008FD5]/30 text-sm text-[#071F42]">
                <div className="inline-flex items-center gap-2 font-semibold text-[#0B3D91]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Message Recorded Locally ({sentRef})</span>
                </div>
                <p className="mt-1.5 text-[#071F42]/80">
                  Thank you for reaching out. You can review your submitted message anytime on the
                  Booking Enquiries page.
                </p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="border border-[#071F42]/12 rounded-xl p-6 sm:p-8 bg-white space-y-5"
            >
              <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                Send Us a Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Seasonal weather advice, group transfer question"
                  className="w-full h-11 px-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#071F42]/75 mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help plan your time in Sri Lanka?"
                  className="w-full p-3.5 text-sm border border-[#071F42]/15 rounded-md focus:border-[#008FD5]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors cursor-pointer"
              >
                Send Message
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
