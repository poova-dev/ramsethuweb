import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/ramsetuData';

export default function Footer({ onOpenBooking }) {
  return (
    <footer className="bg-[#0B2545] text-slate-300 pt-14 pb-8 border-t border-amber-400/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/ram-setu-hero.jpeg"
                alt="Ramsetu.lk Logo"
                className="h-12 w-16 rounded-xl object-cover border border-amber-300/60"
              />
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Ramsetu.lk</h3>
                <p className="text-xs text-amber-300 font-semibold">
                  Parent Company: {COMPANY_INFO.poweredBy}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              “At SKY TOURISM we put our heart and soul into every trip we plan.” Leading specialists in Ram Setu Talaimannar tours, Maha Aarati, and Sri Lanka Ramayana pilgrimage journeys.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                to="/tours"
                className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Tours
              </Link>
              <Link
                to="/stays"
                className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Mannar Stays
              </Link>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Facebook Official
                <ExternalLink className="h-3 w-3" />
              </a>
              <button
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E07A16] px-4 py-1.5 text-xs font-bold text-white hover:bg-amber-600 transition-colors cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-amber-300">
              India &amp; Sri Lanka Offices
            </h4>
            {COMPANY_INFO.offices.map((o) => (
              <div key={o.country} className="space-y-1">
                <p className="font-bold text-white">{o.country}</p>
                <p className="flex items-start gap-1.5 text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-amber-300 shrink-0 mt-0.5" />
                  {o.address}
                </p>
                <a
                  href={o.phoneHref}
                  className="inline-flex items-center gap-1.5 text-amber-200 hover:text-white font-semibold"
                >
                  <Phone className="h-3 w-3" />
                  {o.phone}
                </a>
              </div>
            ))}
          </div>

          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-amber-300">
              Direct Contact
            </h4>
            <p className="text-white font-semibold">{COMPANY_INFO.directorName}</p>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-2 text-slate-200 hover:text-amber-300"
            >
              <Mail className="h-3.5 w-3.5 text-amber-300" />
              {COMPANY_INFO.email}
            </a>
            <div className="pt-2 space-y-1">
              {COMPANY_INFO.websites.map((w) => (
                <p key={w} className="flex items-center gap-2 text-slate-300">
                  <Globe className="h-3.5 w-3.5 text-amber-300" />
                  {w}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Ramsetu.lk — Parent Company: {COMPANY_INFO.poweredBy}. All rights reserved.
          </p>
          <p>A Journey of Devotion... A Blessing for Life...</p>
        </div>
      </div>
    </footer>
  );
}
