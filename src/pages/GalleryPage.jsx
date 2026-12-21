import { useState } from 'react';
import { Camera, MapPin, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/ramsetuData';
import { TextEffect } from '../components/motion-primitives/TextEffect';
import { AnimatedGroup } from '../components/motion-primitives/AnimatedGroup';
import { InView } from '../components/motion-primitives/InView';

const CATEGORIES = ['All', 'Boating', 'Pilgrimage', 'Aarati', 'Ramayana Trail', 'Wildlife', 'Heritage'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const items = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section className="py-14 sm:py-20 bg-white min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <InView y={10}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Camera className="h-3.5 w-3.5" />
              Real Pilgrim Moments
            </span>
          </InView>
          <TextEffect
            as="h1"
            per="word"
            preset="fade-in-blur"
            className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#0B2545]"
          >
            Journeys Across Ram Setu & Sri Lanka
          </TextEffect>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Authentic photos from our Talaimannar boating excursions, evening Aarati, Mannar wildlife, and Seetha Eliya Ramayana trail tours.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#E07A16] text-white shadow-sm'
                    : 'bg-[#FAF7F2] text-slate-700 border border-slate-200 hover:border-amber-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <AnimatedGroup
          key={activeCategory}
          preset="blur-slide"
          stagger={0.06}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {items.map((item) => (
            <button
              key={item.title}
              onClick={() => setSelectedPhoto(item)}
              className="group relative overflow-hidden rounded-2xl bg-slate-100 text-left shadow-xs hover:shadow-xl transition-all cursor-pointer aspect-[4/3] w-full"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#0B2545]">
                {item.category}
              </span>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h2 className="font-bold text-sm leading-snug">{item.title}</h2>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-amber-200">
                  <MapPin className="h-3 w-3 shrink-0" />
                  {item.location}
                </p>
              </div>
            </button>
          ))}
        </AnimatedGroup>
      </div>

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-white/95 p-2.5 text-slate-800 shadow-lg hover:bg-slate-100 cursor-pointer"
              aria-label="Close photo"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-slate-900"
            />
            <div className="px-2 pt-3 pb-1 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">{selectedPhoto.title}</h3>
                <p className="text-xs text-slate-500">{selectedPhoto.location}</p>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                {selectedPhoto.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
