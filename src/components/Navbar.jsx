import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone, Compass } from 'lucide-react';
import { COMPANY_INFO } from '../data/ramsetuData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Tours', to: '/tours' },
  { label: 'Itinerary & Aarati', to: '/itinerary' },
  { label: 'Mannar Stays', to: '/stays' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About & Fleet', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-amber-200/60 bg-white/95 backdrop-blur-md shadow-xs">
      {/* Top Parent Company Utility Bar */}
      <div className="bg-[#0B2545] text-amber-100 text-xs py-1.5 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img
              src="/images/sky-tourism-logo.jpeg"
              alt="Sky Tourism Private Limited"
              className="h-5 w-5 rounded-sm object-contain bg-white p-0.5"
            />
            <span className="font-semibold text-amber-300">
              Parent Company: {COMPANY_INFO.poweredBy}
            </span>
            <span className="hidden sm:inline text-slate-400">•</span>
            <span className="hidden sm:inline text-slate-200">
              Madurai (Since 2014) &amp; Jaffna (Since 2017)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={COMPANY_INFO.indiaPhoneHref} className="hover:text-amber-300 transition-colors">
              IN: {COMPANY_INFO.indiaPhone}
            </a>
            <a href={COMPANY_INFO.sriLankaPhoneHref} className="hover:text-amber-300 transition-colors">
              LK: {COMPANY_INFO.sriLankaPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <img
              src="/images/ram-setu-hero.jpeg"
              alt="Ramsetu.lk Official Logo"
              className="h-9 w-12 sm:h-11 sm:w-16 rounded-xl object-cover border border-amber-300/70 shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B2545] truncate">
                  Ramsetu.lk
                </span>
                <span className="hidden sm:inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  Talaimannar
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 -mt-1 truncate">
                Powered by {COMPANY_INFO.poweredBy}
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#E07A16] underline underline-offset-8 decoration-2'
                      : 'text-slate-700 hover:text-[#E07A16]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={COMPANY_INFO.whatsappSriLanka}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E07A16] to-amber-500 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:from-[#c9680e] hover:to-amber-600 transition-all cursor-pointer"
            >
              <Compass className="h-4 w-4" />
              Book Tour
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg p-2 text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-3.5 py-3 text-sm font-semibold ${
                  isActive
                    ? 'bg-amber-50 text-[#E07A16]'
                    : 'text-slate-700 hover:bg-amber-50 hover:text-[#E07A16]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
