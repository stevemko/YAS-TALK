import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useCopy } from '../i18n/homeCopy';
import { usePlans } from '../data/usePlans';
import { formatKsh, formatUsd } from '../data/plans';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// The two app plans, right on the home page. Premium is bought on the pricing page.
export default function PlansTeaser() {
  const copy = useCopy();
  const c = copy.plans;
  const { plans } = usePlans();

  return (
    <section id="plans" className="relative isolate overflow-hidden bg-night px-5 py-20 text-paper sm:px-8 sm:py-28">
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10 opacity-50" />
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading tone="dark" title={c.title} subtitle={c.subtitle} />
          <Reveal>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-gold underline decoration-gold/50 underline-offset-[6px] hover:decoration-gold"
            >
              {c.compare} <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {plans.map((p, i) => {
            const featured = p.featured;
            return (
              <Reveal
                as="li"
                key={p.key}
                delay={i * 0.08}
                className={`relative flex flex-col rounded-[1.75rem] p-6 sm:p-8 ${
                  featured
                    ? 'overflow-hidden bg-gold text-ink shadow-2xl shadow-gold/20'
                    : 'border border-paper/15 bg-paper/5'
                }`}
              >
                {featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold">
                    Most popular
                  </span>
                )}

                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                <p className={`mt-1 text-sm ${featured ? 'text-ink/70' : 'text-paper/60'}`}>{p.tagline}</p>

                <p className="mt-7 flex items-end gap-2 font-display leading-none">
                  {p.usd > 0 ? (
                    <>
                      <span className="text-5xl font-semibold tabular-nums">{formatUsd(p.usd)}</span>
                      <span className={`pb-1 text-base ${featured ? 'text-ink/70' : 'text-paper/60'}`}>
                        / month
                      </span>
                    </>
                  ) : (
                    <span className="text-5xl font-semibold">Free</span>
                  )}
                </p>
                <p className={`mt-2 text-sm ${featured ? 'text-ink/70' : 'text-paper/60'}`}>
                  {p.usd > 0
                    ? `Billed as ${formatKsh(p.amount)} at checkout`
                    : c.per}
                </p>

                <ul className="mt-7 flex-1 space-y-3 text-sm">
                  {p.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check
                        size={17}
                        className={`mt-0.5 shrink-0 ${featured ? 'text-ink' : 'text-gold'}`}
                        aria-hidden="true"
                      />
                      <span className={featured ? 'text-ink/85' : 'text-paper/80'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/pricing"
                  className={`mt-8 rounded-full px-5 py-3.5 text-center font-semibold transition-transform hover:scale-[1.02] ${
                    featured ? 'bg-ink text-paper' : 'border border-paper/25 text-paper hover:border-gold hover:text-gold'
                  }`}
                >
                  {featured ? c.cta : c.ctaFree}
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <p className="mt-8 text-center text-sm text-paper/55">{c.note}</p>
      </div>
    </section>
  );
}
