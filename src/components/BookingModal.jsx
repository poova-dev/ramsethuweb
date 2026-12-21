import { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO, PARTNER_HOTELS, TOUR_PACKAGES } from '../data/ramsetuData';

export default function BookingModal({ isOpen, onClose, initialPackage, initialHotel }) {
  const [selectedPackage, setSelectedPackage] = useState(
    initialPackage || 'Ram Setu Boating Tour'
  );
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [hotel, setHotel] = useState(initialHotel || 'No hotel needed');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPackage) setSelectedPackage(initialPackage);
  }, [initialPackage]);

  useEffect(() => {
    if (initialHotel) setHotel(initialHotel);
  }, [initialHotel]);

  if (!isOpen) return null;

  const isBoating = selectedPackage === 'Ram Setu Boating Tour';
  const estimatedLkr =
    isBoating && guests === 7
      ? 18480
      : isBoating
      ? guests * 2640
      : null;

  const whatsappMessage = encodeURIComponent(
    `Namaste Sky Tourism / Ramsetu.lk!\n` +
      `I would like to book: *${selectedPackage}*\n` +
      `Name: ${name || 'Guest'}\n` +
      `Phone: ${phone || 'Not provided'}\n` +
      `Travel Date: ${date || 'Flexible'}\n` +
      `Guests: ${guests}\n` +
      `Stay Preference: ${hotel}` +
      (estimatedLkr ? `\nEstimated Boating Cost: LKR ${estimatedLkr.toLocaleString()}` : '')
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 rounded-full p-2 text-slate-500 hover:bg-slate-100 cursor-pointer"
          aria-label="Close booking modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <CheckCircle2 className="h-14 w-14 text-emerald-600 mx-auto" />
            <h3 className="font-display text-3xl font-bold text-[#0B2545]">
              Inquiry Ready!
            </h3>
            <p className="text-sm text-slate-600">
              Send your reservation details directly to our Talaimannar / Madurai desk via WhatsApp or Email for instant confirmation.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={`${COMPANY_INFO.whatsappSriLanka}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <Phone className="h-4 w-4" />
                Send via WhatsApp (Sri Lanka Desk: +94 701115556)
              </a>
              <a
                href={`${COMPANY_INFO.whatsappIndia}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2545] px-5 py-3 text-sm font-bold text-white hover:bg-[#133866]"
              >
                <Phone className="h-4 w-4" />
                Send via WhatsApp (India Desk: +91 94443 77980)
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}?subject=Ramsetu.lk%20Booking%20Inquiry&body=${whatsappMessage}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                <Mail className="h-4 w-4" />
                Email {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        ) : (
          <>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E07A16]">
              Ramsetu.lk • Sky Tourism Pvt Ltd
            </span>
            <h3 className="mt-1 font-display text-3xl font-bold text-[#0B2545]">
              Book Your Ram Setu Experience
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Instant quote &amp; permit coordination with Muthuraja Krishnan &amp; our Sri Lanka team.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
          </>
        )}
      </div>
    </div>
  );
}
