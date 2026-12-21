import { ArrowRight, MapPin, ShieldCheck, Sparkles, Anchor } from 'lucide-react';
import { COMPANY_INFO } from '../data/ramsetuData';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative overflow-hidden bg-[#0B2545] text-white">
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/ram-setu-hero.jpeg"
          alt="Ram Setu — The Divine Bridge of Indo Lanka, Talaimannar"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/85 to-[#0B2545]/50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <MapPin className="h-3.5 w-3.5" />
              Talaimannar • Mannar • Northern Sri Lanka
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">
              Experience the Sacred{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-300">
                Rama Setu
              </span>{' '}
              by Boat &amp; Maha Aarati
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
              Official pilgrimage &amp; coastal excursion portal <strong className="text-white">Ramsetu.lk</strong>,
              powered by <strong className="text-amber-300">{COMPANY_INFO.poweredBy}</strong> (Madurai &amp; Jaffna).
              Journey to the legendary Divine Bridge of Indo-Lanka with guided boating, holy dip, wildlife, and the 7:00 PM Maha Aarati.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onOpenBooking('Ram Setu Boating Tour')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E07A16] to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-amber-900/30 hover:from-[#c9680e] hover:to-amber-600 transition-all cursor-pointer"
              >
                Book Ram Setu Tour
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#itinerary"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20 transition-all"
              >
                View One Day Itinerary
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15">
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
            </div>
          </div>

          {/* Right side showcase card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-3 backdrop-blur-md shadow-2xl">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/images/ram-setu-hero.jpeg"
                  alt="Ram Setu Sandbanks & Boat"
                  className="w-full h-64 sm:h-72 object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#0B2545]/90 backdrop-blur-sm p-3.5 border border-amber-400/30">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                        Private 7-Person Boat
                      </p>
                      <p className="text-lg font-extrabold text-white">LKR 18,480 / Boat</p>
                    </div>
                    <button
                      onClick={() => onOpenBooking('Ram Setu Boating Tour')}
                      className="rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs text-slate-200">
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
          </div>
        </div>
      </div>
    </section>
  );
}
