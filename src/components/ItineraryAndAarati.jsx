import { Flame, Clock, Sparkles, Utensils, Flower2, Waves } from 'lucide-react';
import { ONE_DAY_ITINERARY, AARATI_TIERS } from '../data/ramsetuData';

const AARATI_FEATURES = [
  { icon: Flame, text: 'Traditional Aarati with Devotional Chants' },
  { icon: Sparkles, text: 'Spiritual Prayers and Ram Naam' },
  { icon: Flower2, text: 'Sacred Flower Offering' },
  { icon: Waves, text: 'Rama Setu Darshan (Coastal View)' },
  { icon: Utensils, text: 'Prasadam (Vegetarian)' },
];

export default function ItineraryAndAarati({ onOpenBooking }) {
  return (
    <section id="itinerary" className="py-16 sm:py-20 bg-white border-y border-amber-200/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: One Day Itinerary Timeline */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-900">
              7:00 AM to 7:00 PM Schedule
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#0B2545]">
              Rama Setu One Day Tour Itinerary
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              A seamless 12-hour spiritual &amp; coastal journey in Talaimannar, Northern Sri Lanka — culminating in the divine evening Maha Aarati.
            </p>

            <div className="mt-8 relative space-y-4 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-0.5 before:bg-amber-200">
              {ONE_DAY_ITINERARY.map((step) => (
                <div key={step.time} className="relative pl-12">
                  <div
                    className={`absolute left-2.5 top-2.5 h-4 w-4 rounded-full border-2 ${
                      step.featured
                        ? 'bg-[#E07A16] border-amber-200 ring-4 ring-amber-100'
                        : 'bg-white border-[#0B2545]'
                    }`}
                  />
                  <div
                    className={`rounded-2xl p-4 border transition-all ${
                      step.featured
                        ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-300 shadow-sm'
                        : 'bg-[#FAF7F2] border-slate-200/80 hover:border-amber-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider ${
                          step.featured ? 'text-[#E07A16]' : 'text-[#0B2545]'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {step.time}
                      </span>
                      {step.featured && (
                        <span className="rounded-full bg-[#E07A16] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                          Evening Highlight
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0B2545]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Ramasetu Aarati Experience */}
          <div id="aarati" className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#0B2545] p-6 sm:p-8 text-white shadow-xl">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Flame className="h-4 w-4" />
                The Divine Spiritual Experience
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Ramasetu Aarati Packages
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Experience the divine beauty of Rama Setu through the sacred evening Aarati ceremony at Talaimannar.
              </p>

              {/* Included Rituals */}
              <div className="mt-6 space-y-2.5">
                {AARATI_FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.text}
                      className="flex items-center gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 text-sm text-amber-50"
                    >
                      <Icon className="h-4 w-4 text-amber-300 shrink-0" />
                      <span>{feat.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* 4 Duration Tiers */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AARATI_TIERS.map((tier) => (
                  <div
                    key={tier.name}
                    className="rounded-2xl border border-amber-400/30 bg-white/5 p-3.5 hover:bg-white/10 transition-colors"
                  >
                    <span className="inline-block rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                      {tier.duration}
                    </span>
                    <h4 className="mt-1.5 font-bold text-sm text-white">{tier.name}</h4>
                    <p className="mt-1 text-xs text-slate-300 leading-snug">{tier.desc}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onOpenBooking('Ramasetu Aarati Experience')}
                className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#E07A16] to-amber-500 py-3.5 text-sm font-bold text-white shadow-md hover:from-[#c9680e] hover:to-amber-600 transition-all cursor-pointer"
              >
                Book Your Aarati Tour Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
