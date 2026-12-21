import { useState } from 'react';
import { CheckCircle2, Clock, Eye, ArrowRight, X, Globe2 } from 'lucide-react';
import { TOUR_PACKAGES, SKY_TOURISM_CATALOG } from '../data/ramsetuData';
import { TextEffect } from '../components/motion-primitives/TextEffect';
import { AnimatedGroup } from '../components/motion-primitives/AnimatedGroup';
import { InView } from '../components/motion-primitives/InView';

const CATALOG_TABS = Object.keys(SKY_TOURISM_CATALOG);

export default function ToursPage({ onOpenBooking }) {
  const [flyerModal, setFlyerModal] = useState(null);
  const [activeTab, setActiveTab] = useState(CATALOG_TABS[0]);

  return (
    <section className="py-14 sm:py-20 bg-[#FAF7F2] min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <InView y={10}>
            <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
              Curated Spiritual &amp; Coastal Experiences
            </span>
          </InView>
          <TextEffect
            as="h1"
            per="word"
            preset="fade-in-blur"
            className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#0B2545]"
          >
            Ram Setu Signature Tour Packages
          </TextEffect>
          <TextEffect
            as="p"
            per="word"
            preset="slide"
            delay={0.15}
            className="mt-3 text-slate-600 text-sm sm:text-base"
          >
            Operated by Sky Tourism Private Limited with Talaimannar boat operators, wildlife permits, and devotional Aarati arrangements.
          </TextEffect>
        </div>

        <AnimatedGroup preset="blur-slide" className="grid md:grid-cols-3 gap-8">
          {TOUR_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-amber-200/70 bg-white shadow-sm hover:shadow-xl transition-all duration-300 h-full"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950 shadow-sm">
                  {pkg.badge}
                </span>
                <button
                  onClick={() => setFlyerModal(pkg)}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#0B2545] hover:bg-white transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Official Flyer
                </button>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                  <Clock className="h-3.5 w-3.5" />
                  {pkg.duration}
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B2545]">
                  {pkg.title}
                </h2>
                <p className="text-xs text-slate-500">{pkg.subtitle}</p>

                <div className="mt-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 p-3.5">
                  <div className="text-xl font-extrabold text-[#0B2545]">{pkg.priceMain}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{pkg.priceNote}</div>
                  <div className="mt-2 pt-2 border-t border-amber-200/60 text-xs font-bold text-amber-900">
                    {pkg.groupPrice}
                  </div>
                  <div className="text-[11px] text-slate-500">{pkg.groupNote}</div>
                </div>

                <ul className="mt-5 space-y-2.5 flex-1">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onOpenBooking(pkg.title)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2545] px-4 py-3 text-sm font-bold text-white hover:bg-[#133866] transition-colors cursor-pointer"
                >
                  Book {pkg.title}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </AnimatedGroup>

        {/* Full Sky Tourism Catalog from skytourism.in */}
        <div className="mt-16 rounded-3xl border border-amber-200/80 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E07A16]">
                <Globe2 className="h-4 w-4" />
                Sky Tourism Parent Company Catalog (skytourism.in)
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                More Sri Lanka, India, International &amp; Helicopter Tours
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATALOG_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'bg-[#0B2545] text-white shadow-xs'
                      : 'bg-[#FAF7F2] text-slate-700 border border-slate-200 hover:border-amber-400'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <AnimatedGroup
            key={activeTab}
            preset="scale"
            stagger={0.04}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {SKY_TOURISM_CATALOG[activeTab].map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#FAF7F2] p-4 hover:border-amber-400 transition-colors h-full"
              >
                <div>
                  <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    {item.duration}
                  </span>
                  <h3 className="mt-2 font-bold text-base text-[#0B2545]">{item.name}</h3>
                </div>
                <button
                  onClick={() => onOpenBooking(`${item.name} (${item.duration})`)}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#E07A16] hover:underline cursor-pointer"
                >
                  Request Itinerary &amp; Quote
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </AnimatedGroup>
        </div>
      </div>

      {flyerModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setFlyerModal(null)}
        >
          <div
            className="relative max-w-2xl w-full rounded-2xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setFlyerModal(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-white/95 p-2.5 text-slate-800 shadow-lg hover:bg-slate-100 cursor-pointer"
              aria-label="Close flyer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={flyerModal.image}
              alt={flyerModal.title}
              className="w-full max-h-[82vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
