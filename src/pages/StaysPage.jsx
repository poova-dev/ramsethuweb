import { useState } from 'react';
import { MapPin, Building2, ArrowUpRight } from 'lucide-react';
import { PARTNER_HOTELS } from '../data/ramsetuData';
import { TextEffect } from '../components/motion-primitives/TextEffect';
import { AnimatedGroup } from '../components/motion-primitives/AnimatedGroup';
import { InView } from '../components/motion-primitives/InView';

const STAY_FILTERS = ['All', 'Talaimannar', 'Mannar', 'Pool & Resort'];

export default function StaysPage({ onBookWithHotel }) {
  const [filter, setFilter] = useState('All');

  const filtered = PARTNER_HOTELS.filter((h) => {
    if (filter === 'All') return true;
    if (filter === 'Talaimannar') return h.location.toLowerCase().includes('talaimannar');
    if (filter === 'Mannar') return h.location.toLowerCase().includes('mannar');
    if (filter === 'Pool & Resort') {
      return (
        h.tag.toLowerCase().includes('pool') ||
        h.name.toLowerCase().includes('resort') ||
        h.tag.toLowerCase().includes('eco-lodge')
      );
    }
    return true;
  });

  return (
    <section className="py-14 sm:py-20 bg-[#FAF7F2] min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <InView y={10}>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                <Building2 className="h-3.5 w-3.5" />
                Verified Mannar &amp; Talaimannar Stays
              </span>
            </InView>
            <TextEffect
              as="h1"
              per="word"
              preset="fade-in-blur"
              className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#0B2545]"
            >
              Nearby Hotels & Pilgrim Stays
            </TextEffect>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
              Combine your Ram Setu Boating or One Day Tour with comfortable accommodations in Talaimannar and Mannar.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {STAY_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  filter === f
                    ? 'bg-[#0B2545] text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-amber-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <AnimatedGroup
          key={filter}
          preset="blur-slide"
          stagger={0.05}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filtered.map((hotel) => (
            <div
              key={hotel.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs hover:shadow-lg transition-all h-full"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#0B2545] shadow-xs">
                  {hotel.tag}
                </span>
                <span className="absolute bottom-3 right-3 rounded-lg bg-[#0B2545]/90 px-2.5 py-1 text-xs font-extrabold text-amber-300">
                  {hotel.price}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h2 className="font-bold text-base text-[#0B2545] line-clamp-1">
                  {hotel.name}
                </h2>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  {hotel.location}
                </p>

                <button
                  onClick={() => onBookWithHotel(hotel.name)}
                  className="mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50/70 px-3 py-2 text-xs font-bold text-[#0B2545] hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  Request Stay + Tour
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
