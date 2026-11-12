import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { NEXT_PHASE } from '../data/roadmap';
import Reveal from './Reveal';

// Home teaser for the language roadmap: shows that YasTalk keeps growing.
export default function RoadmapTeaser() {
  const { t } = useLanguage();
  const p = t.roadmap;

  return (
    <section id="roadmap" className="border-y border-ink/10 band-mint px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-teal">
            <Sparkles size={14} aria-hidden="true" /> {p.eyebrow}
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {p.title}
          </h2>
          <p className="mt-4 leading-relaxed text-ink/70">{p.soonBody}</p>
          <Link
            to="/languages"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-teal"
          >
            {p.viewAll} <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="flex flex-wrap gap-2.5">
            {NEXT_PHASE.map((lang, i) => (
              <li
                key={lang.name}
                className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-sm text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-sm"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${['bg-leaf', 'bg-lagoon', 'bg-sky', 'bg-gold'][i % 4]}`}
                  aria-hidden="true"
                />
                <span className="font-medium" dir={lang.rtl ? 'rtl' : 'ltr'}>
                  {lang.native}
                </span>
                {lang.native !== lang.name && <span className="text-ink/45">{lang.name}</span>}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-ink/55">{p.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
