import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, Globe2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { APP_LANGUAGES } from '../i18n/translations';
import { NEXT_PHASE, LIVE_REGION, LIVE_DOT } from '../data/roadmap';
import Reveal from '../components/Reveal';

export default function RoadmapPage() {
  const { t } = useLanguage();
  const p = t.roadmap;

  return (
    <div className="bg-paper">
      {/* Hero */}
      <section className="relative overflow-hidden bg-night px-5 pb-20 pt-16 text-paper sm:px-8 sm:pb-28 sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-teal/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl">
          <p className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
            <Globe2 size={15} aria-hidden="true" /> {p.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl font-semibold leading-tight sm:text-6xl">
            {p.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-paper/70">
            {p.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold">
              <Check size={15} aria-hidden="true" /> {p.liveTitle}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-sm font-semibold text-paper/75">
              <Clock size={15} aria-hidden="true" /> {p.soonTitle}
            </span>
          </div>
        </div>
      </section>

      {/* Live today */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                  {p.liveTitle}
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{p.liveBody}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-4 py-2 text-sm font-semibold text-teal">
                <Check size={15} aria-hidden="true" /> {p.liveTitle}
              </span>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {APP_LANGUAGES.map((lang, i) => (
              <Reveal
                as="li"
                key={lang.code}
                delay={(i % 5) * 0.05}
                className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-lg hover:shadow-ink/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 rounded-full ${LIVE_DOT[lang.code] || 'bg-teal'}`}
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-teal">
                    <Check size={11} aria-hidden="true" /> {p.liveTitle}
                  </span>
                </div>
                <p
                  className="mt-4 font-display text-2xl font-semibold text-ink"
                  dir={lang.rtl ? 'rtl' : 'ltr'}
                >
                  {lang.native}
                </p>
                {lang.native !== lang.label && (
                  <p className="mt-0.5 text-sm font-medium text-ink/55">{lang.label}</p>
                )}
                <p className="mt-3 text-xs leading-relaxed text-ink/60">
                  {LIVE_REGION[lang.code]}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Next phase */}
      <section className="border-y border-ink/10 bg-paper-soft px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                  {p.soonTitle}
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{p.soonBody}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink/70">
                <Clock size={15} aria-hidden="true" /> {p.soonTitle}
              </span>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {NEXT_PHASE.map((lang, i) => (
              <Reveal
                as="li"
                key={lang.name}
                delay={(i % 5) * 0.05}
                className="flex flex-col rounded-2xl border border-dashed border-ink/20 bg-white/60 p-5 transition-colors hover:border-gold/70 hover:bg-white"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-gold" aria-hidden="true" />
                  <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#8a5d00]">
                    {p.soonTitle}
                  </span>
                </div>
                <p
                  className="mt-4 font-display text-2xl font-semibold text-ink"
                  dir={lang.rtl ? 'rtl' : 'ltr'}
                >
                  {lang.native}
                </p>
                {lang.native !== lang.name && (
                  <p className="mt-0.5 text-sm font-medium text-ink/55">{lang.name}</p>
                )}
                <p className="mt-3 text-xs leading-relaxed text-ink/60">{lang.region}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-12">
            <div className="flex flex-col gap-6 rounded-3xl bg-ink p-8 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <p className="flex max-w-xl items-start gap-3 leading-relaxed text-paper/80">
                <Sparkles size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                {p.note}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/#cta"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink transition-transform hover:scale-105"
                >
                  {p.cta} <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                </a>
                <Link
                  to="/app"
                  className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-gold hover:text-gold"
                >
                  {t.nav.app}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
