import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Sparkles,
  Anchor,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/ramsetuData';
import { TextEffect } from '../components/motion-primitives/TextEffect';
import { AnimatedGroup } from '../components/motion-primitives/AnimatedGroup';
import { InView } from '../components/motion-primitives/InView';
import ToursPage from './ToursPage';
import ItineraryPage from './ItineraryPage';
import StaysPage from './StaysPage';
import GalleryPage from './GalleryPage';
import AboutPage from './AboutPage';

export default function HomePage({ onOpenBooking, onBookWithHotel }) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071931] via-[#0B2545] to-[#123A6A] text-white">
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-sky-400/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <InView y={10}>
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <MapPin className="h-3.5 w-3.5" />
                  Talaimannar • Mannar • Northern Sri Lanka
                </div>
              </InView>

              <TextEffect
                as="h1"
                per="word"
                preset="fade-in-blur"
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white"
              >
                Experience the Sacred Rama Setu by Boat & Maha Aarati
              </TextEffect>

              <TextEffect
                as="p"
                per="word"
                preset="slide"
                delay={0.2}
                className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed"
              >
                Official pilgrimage & coastal excursion portal Ramsetu.lk — Parent Company: Sky Tourism Private Limited (Madurai & Jaffna). Journey to the Divine Bridge of Indo-Lanka with guided boating, holy dip, wildlife, and the 7:00 PM Maha Aarati.
              </TextEffect>

              <InView delay={0.3} y={14}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                  <button
                    onClick={() => onOpenBooking('Ram Setu Boating Tour')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E07A16] to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-amber-900/30 hover:from-[#c9680e] hover:to-amber-600 transition-all cursor-pointer"
                  >
                    Book Ram Setu Tour
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    to="/tours"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20 transition-all"
                  >
                    Open Tours Page
                  </Link>
                </div>
              </InView>

              <AnimatedGroup
                preset="blur-slide"
                delay={0.35}
                className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15"
              >
                <div>
                  <p className="text-2xl font-extrabold text-amber-300">LKR 2,640</p>
                  <p className="text-xs text-slate-300">Per Person Boating Tour</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-amber-300">7:00 PM</p>
                  <p className="text-xs text-slate-300">Daily Rama Setu Maha Aarati</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-2xl font-extrabold text-amber-300">Since 2014</p>
                  <p className="text-xs text-slate-300">Trusted India–Sri Lanka DMC</p>
                </div>
              </AnimatedGroup>
            </div>

            {/* Right: Ramsetu.lk Official Logo & Parent Company Card */}
            <div className="lg:col-span-5">
              <InView delay={0.15} y={20}>
                <div className="rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur-md shadow-2xl space-y-4">
                  <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-inner">
                    <img
                      src="/images/ram-setu-hero.jpeg"
                      alt="Ramsetu.lk Official Logo — The Divine Bridge of Indo Lanka"
                      className="w-full h-56 sm:h-64 object-cover rounded-xl"
                    />
                  </div>

                  {/* Parent Company Attribution */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#071931]/90 p-3.5 border border-amber-400/30">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src="/images/sky-tourism-logo.jpeg"
                        alt="Sky Tourism Private Limited"
                        className="h-11 w-11 rounded-xl object-contain bg-white p-1 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          Parent Company
                        </p>
                        <p className="text-sm font-extrabold text-white truncate">
                          {COMPANY_INFO.poweredBy}
                        </p>
                        <p className="text-[11px] text-slate-300 truncate">
                          {COMPANY_INFO.directorName} • {COMPANY_INFO.indiaPhone}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onOpenBooking('Ram Setu Boating Tour')}
                      className="w-full sm:w-auto shrink-0 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      Reserve
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-200">
                    <div className="rounded-xl bg-white/10 p-2.5 flex flex-col items-center gap-1">
                      <Anchor className="h-4 w-4 text-amber-300" />
                      <span>Guided Boat</span>
                    </div>
                    <div className="rounded-xl bg-white/10 p-2.5 flex flex-col items-center gap-1">
                      <Sparkles className="h-4 w-4 text-amber-300" />
                      <span>Maha Aarati</span>
                    </div>
                    <div className="rounded-xl bg-white/10 p-2.5 flex flex-col items-center gap-1">
                      <ShieldCheck className="h-4 w-4 text-amber-300" />
                      <span>Safe &amp; Licensed</span>
                    </div>
                  </div>
                </div>
              </InView>
            </div>
          </div>
        </div>
      </section>

      {/* All Sections in Single Home Page (also accessible as separate pages via Navbar) */}
      <ToursPage onOpenBooking={onOpenBooking} />
      <ItineraryPage onOpenBooking={onOpenBooking} />
      <StaysPage onBookWithHotel={onBookWithHotel} />
      <GalleryPage />
      <AboutPage />
    </div>
  );
}
