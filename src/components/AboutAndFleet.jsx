import { Award, ShieldCheck, Car, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { COMPANY_INFO, SRI_LANKA_TRAIL_SPOTS } from '../data/ramsetuData';

export default function AboutAndFleet() {
  return (
    <section id="about" className="py-16 sm:py-20 bg-[#FAF7F2] border-t border-amber-200/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: Story & Offices */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/images/sky-tourism-logo.jpeg"
                alt="Sky Tourism Private Limited"
                className="h-14 w-14 rounded-2xl object-contain bg-white p-1 border border-slate-200 shadow-xs"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E07A16]">
                  Powered by
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545]">
                  {COMPANY_INFO.poweredBy}
                </h2>
              </div>
            </div>

            <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
              {COMPANY_INFO.aboutParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Key trust badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Award, label: 'Trusted Service' },
                { icon: ShieldCheck, label: 'Best Price Guarantee' },
                { icon: Car, label: 'Own Fleet & Drivers' },
                { icon: Phone, label: '24/7 Support' },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.label}
                    className="rounded-2xl bg-white border border-slate-200/80 p-3 text-center shadow-xs"
                  >
                    <Icon className="h-5 w-5 text-[#E07A16] mx-auto" />
                    <p className="mt-1.5 text-xs font-bold text-[#0B2545]">{b.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Ramayana & Heritage Trail */}
            <div className="rounded-2xl bg-white border border-amber-200/70 p-5">
              <h3 className="font-display text-xl font-bold text-[#0B2545]">
                Sri Lanka Ramayana &amp; Heritage Destinations
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {SRI_LANKA_TRAIL_SPOTS.map((spot) => (
                  <span
                    key={spot}
                    className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-900"
                  >
                    {spot}
                  </span>
                ))}
              </div>
            </div>

            {/* Offices */}
            <div id="contact" className="grid sm:grid-cols-2 gap-4">
              {COMPANY_INFO.offices.map((office) => (
                <div
                  key={office.country}
                  className="rounded-2xl bg-[#0B2545] text-white p-4 space-y-2"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {office.country}
                  </p>
                  <p className="text-xs text-slate-200 flex items-start gap-1.5 leading-relaxed">
                    <MapPin className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                    {office.address}
                  </p>
                  <a
                    href={office.phoneHref}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-amber-300"
                  >
                    <Phone className="h-3.5 w-3.5 text-amber-300" />
                    {office.phone}
                  </a>
                </div>
              ))}
            </div>

            {/* Director & Direct Channels */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-slate-600">
              <span>
                Contact: <strong className="text-[#0B2545]">{COMPANY_INFO.directorName}</strong>
              </span>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1 text-[#0B2545] hover:text-[#E07A16]"
              >
                <Mail className="h-3.5 w-3.5" />
                {COMPANY_INFO.email}
              </a>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-blue-700 hover:underline"
              >
                Facebook Official Page
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right: Official Sky Tourism Fleet & About Poster */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white p-3 border border-amber-200/80 shadow-xl">
              <img
                src="/images/poster-sky-tourism-about.jpeg"
                alt="Sky Tourism — Our Fleets, Sri Lanka Ramayana Trail & Offices"
                className="w-full rounded-2xl object-cover"
              />
              <div className="mt-3 px-2 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span className="font-semibold text-[#0B2545]">
                  Our Fleets: Sedans, Luxury Cars, Vans &amp; Tourist Coaches
                </span>
                <span>www.skytourism.in • www.ramsetu.lk</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
