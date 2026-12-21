import { Award, ShieldCheck, Car, MapPin, Phone, Mail, ExternalLink, Calendar } from 'lucide-react';
import { COMPANY_INFO, COMPANY_TIMELINE, SRI_LANKA_TRAIL_SPOTS } from '../data/ramsetuData';
import { TextEffect } from '../components/motion-primitives/TextEffect';
import { AnimatedGroup } from '../components/motion-primitives/AnimatedGroup';
import { InView } from '../components/motion-primitives/InView';

export default function AboutPage() {
  return (
    <section className="py-14 sm:py-20 bg-[#FAF7F2] min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <InView y={12}>
              <div className="flex items-center gap-3">
                <img
                  src="/images/sky-tourism-logo.jpeg"
                  alt="Sky Tourism Private Limited"
                  className="h-14 w-14 rounded-2xl object-contain bg-white p-1 border border-slate-200 shadow-xs"
                />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E07A16]">
                    Parent Company of Ramsetu.lk
                  </span>
                  <TextEffect
                    as="h1"
                    per="word"
                    preset="fade-in-blur"
                    className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545]"
                  >
                    {COMPANY_INFO.poweredBy}
                  </TextEffect>
                </div>
              </div>
            </InView>

            <InView delay={0.1} y={14}>
              <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                {COMPANY_INFO.aboutParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </InView>

            <AnimatedGroup preset="scale" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Award, label: 'AAI Accredited' },
                { icon: ShieldCheck, label: 'Safety & Comfort' },
                { icon: Car, label: 'Own Fleet & Drivers' },
                { icon: Phone, label: '24/7 Support' },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.label}
                    className="rounded-2xl bg-white border border-slate-200/80 p-3 text-center shadow-xs h-full"
                  >
                    <Icon className="h-5 w-5 text-[#E07A16] mx-auto" />
                    <p className="mt-1.5 text-xs font-bold text-[#0B2545]">{b.label}</p>
                  </div>
                );
              })}
            </AnimatedGroup>

            <InView delay={0.2}>
              <div className="rounded-2xl bg-white border border-amber-200/70 p-5">
                <h2 className="font-display text-xl font-bold text-[#0B2545]">
                  Sri Lanka Ramayana &amp; Heritage Destinations
                </h2>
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
            </InView>

            <AnimatedGroup preset="blur-slide" className="grid sm:grid-cols-2 gap-4">
              {COMPANY_INFO.offices.map((office) => (
                <div
                  key={office.country}
                  className="rounded-2xl bg-[#0B2545] text-white p-4 space-y-2 h-full"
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
            </AnimatedGroup>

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
                href={`mailto:${COMPANY_INFO.bookingEmail}`}
                className="inline-flex items-center gap-1 text-[#0B2545] hover:text-[#E07A16]"
              >
                <Mail className="h-3.5 w-3.5" />
                {COMPANY_INFO.bookingEmail}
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

          <div className="lg:col-span-6">
            <InView delay={0.15} y={24}>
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
            </InView>
          </div>
        </div>

        {/* Company Timeline from skytourism.in/about-us */}
        <div className="rounded-3xl bg-white border border-amber-200/80 p-6 sm:p-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E07A16]">
              <Calendar className="h-3.5 w-3.5" />
              Milestones Since 2014
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#0B2545]">
              Sky Tourism Company Timeline
            </h2>
          </div>

          <AnimatedGroup
            preset="blur-slide"
            className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {COMPANY_TIMELINE.map((m) => (
              <div
                key={m.date}
                className="rounded-2xl bg-[#FAF7F2] border border-slate-200/80 p-4 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0B2545] px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                      {m.date}
                    </span>
                    <span className="text-[11px] font-bold text-[#E07A16]">{m.location}</span>
                  </div>
                  <h3 className="mt-3 font-bold text-sm text-[#0B2545]">{m.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </AnimatedGroup>
        </div>
      </div>
    </section>
  );
}
