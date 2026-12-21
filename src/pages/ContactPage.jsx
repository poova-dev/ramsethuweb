import { useState } from 'react';
import { MapPin, Phone, Mail, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, PARTNER_HOTELS, TOUR_PACKAGES } from '../data/ramsetuData';
import { TextEffect } from '../components/motion-primitives/TextEffect';
import { AnimatedGroup } from '../components/motion-primitives/AnimatedGroup';
import { InView } from '../components/motion-primitives/InView';

export default function ContactPage() {
  const [selectedPackage, setSelectedPackage] = useState('Ram Setu Boating Tour');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [hotel, setHotel] = useState('No hotel needed');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isBoating = selectedPackage === 'Ram Setu Boating Tour';
  const estimatedLkr =
    isBoating && guests === 7 ? 18480 : isBoating ? guests * 2640 : null;

  const whatsappMessage = encodeURIComponent(
    `Namaste Sky Tourism / Ramsetu.lk!\n` +
      `Package: *${selectedPackage}*\n` +
      `Name: ${name || 'Guest'}\n` +
      `Phone: ${phone || 'Not provided'}\n` +
      `Travel Date: ${date || 'Flexible'}\n` +
      `Guests: ${guests}\n` +
      `Stay Preference: ${hotel}` +
      (estimatedLkr ? `\nEstimated Boating Cost: LKR ${estimatedLkr.toLocaleString()}` : '')
  );

  return (
    <section className="py-14 sm:py-20 bg-[#FAF7F2] min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <InView y={10}>
            <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
              24/7 Pilgrimage Desk
            </span>
          </InView>
          <TextEffect
            as="h1"
            per="word"
            preset="fade-in-blur"
            className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#0B2545]"
          >
            Contact & Instant Reservation
          </TextEffect>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Reach Muthuraja Krishnan and our Madurai &amp; Jaffna teams directly for Ram Setu boating permits, Maha Aarati, and Sri Lanka Ramayana packages.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Offices & Direct Info */}
          <div className="lg:col-span-5 space-y-5">
            <AnimatedGroup preset="blur-slide" className="space-y-4">
              {COMPANY_INFO.offices.map((office) => (
                <div
                  key={office.country}
                  className="rounded-2xl bg-[#0B2545] text-white p-6 space-y-2.5 shadow-md"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {office.country}
                  </p>
                  <p className="text-sm text-slate-200 flex items-start gap-2 leading-relaxed">
                    <MapPin className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                    {office.address}
                  </p>
                  <a
                    href={office.phoneHref}
                    className="inline-flex items-center gap-2 text-base font-bold text-white hover:text-amber-300"
                  >
                    <Phone className="h-4 w-4 text-amber-300" />
                    {office.phone}
                  </a>
                </div>
              ))}

              <div className="rounded-2xl bg-white border border-amber-200/80 p-6 space-y-3 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E07A16]">
                  Leadership &amp; Official Channels
                </p>
                <p className="text-base font-bold text-[#0B2545]">
                  {COMPANY_INFO.directorName}
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#E07A16]"
                >
                  <Mail className="h-4 w-4 text-[#E07A16]" />
                  {COMPANY_INFO.email}
                </a>
                <a
                  href={COMPANY_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
                >
                  Sky Tourism Official Facebook
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </AnimatedGroup>
          </div>

          {/* Right: Booking Form */}
          <div className="lg:col-span-7">
            <InView delay={0.15} y={20}>
              <div className="rounded-3xl bg-white border border-amber-200/80 p-6 sm:p-8 shadow-lg">
                {submitted ? (
                  <div className="text-center py-6 space-y-4">
                    <CheckCircle2 className="h-14 w-14 text-emerald-600 mx-auto" />
                    <h2 className="font-display text-3xl font-bold text-[#0B2545]">
                      Inquiry Ready!
                    </h2>
                    <p className="text-sm text-slate-600">
                      Send your reservation details directly to our Talaimannar / Madurai desk via WhatsApp or Email.
                    </p>
                    <div className="flex flex-col gap-2.5 pt-2">
                      <a
                        href={`${COMPANY_INFO.whatsappSriLanka}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                      >
                        <Phone className="h-4 w-4" />
                        Send via WhatsApp (Sri Lanka: +94 701115556)
                      </a>
                      <a
                        href={`${COMPANY_INFO.whatsappIndia}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2545] px-5 py-3 text-sm font-bold text-white hover:bg-[#133866]"
                      >
                        <Phone className="h-4 w-4" />
                        Send via WhatsApp (India: +91 94443 77980)
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.email}?subject=Ramsetu.lk%20Booking%20Inquiry&body=${whatsappMessage}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                      >
                        <Mail className="h-4 w-4" />
                        Email {COMPANY_INFO.email}
                      </a>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-800 pt-2 cursor-pointer"
                      >
                        Edit Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-3xl font-bold text-[#0B2545]">
                      Book Your Tour or Stay
                    </h2>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Select Package
                      </label>
                      <select
                        value={selectedPackage}
                        onChange={(e) => setSelectedPackage(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#E07A16] focus:outline-hidden"
                      >
                        {TOUR_PACKAGES.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                        <option value="Custom Sri Lanka Ramayana Tour">
                          Custom Sri Lanka Ramayana Tour
                        </option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Travel Date
                        </label>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#E07A16] focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Number of Guests
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="50"
                          value={guests}
                          onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#E07A16] focus:outline-hidden"
                        />
                      </div>
                    </div>

                    {estimatedLkr && (
                      <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 flex items-center justify-between">
                        <span className="text-xs font-semibold text-amber-900">
                          Estimated Boating Cost ({guests} {guests === 1 ? 'person' : 'persons'})
                        </span>
                        <span className="text-base font-extrabold text-[#0B2545]">
                          LKR {estimatedLkr.toLocaleString()}
                        </span>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Optional Mannar / Talaimannar Hotel
                      </label>
                      <select
                        value={hotel}
                        onChange={(e) => setHotel(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#E07A16] focus:outline-hidden"
                      >
                        <option value="No hotel needed">No hotel needed</option>
                        {PARTNER_HOTELS.map((h) => (
                          <option key={h.name} value={h.name}>
                            {h.name} ({h.location}) — {h.price}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#E07A16] focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 / +94 ..."
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#E07A16] focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E07A16] to-amber-500 py-3.5 text-sm font-bold text-white shadow-md hover:from-[#c9680e] hover:to-amber-600 transition-all cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Continue to WhatsApp / Email Confirmation
                    </button>
                  </form>
                )}
              </div>
            </InView>
          </div>
        </div>
      </div>
    </section>
  );
}
