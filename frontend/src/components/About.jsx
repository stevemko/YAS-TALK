import { BadgeCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE } from '../config/site';

export default function About() {
  const { t } = useLanguage();
  const points = [
    { title: t.about.point1Title, body: t.about.point1Body },
    { title: t.about.point2Title, body: t.about.point2Body },
    { title: t.about.point3Title, body: t.about.point3Body },
  ];

  return (
    <section id="about" className="bg-paper-soft px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-rust">
            {t.about.eyebrow}
          </span>
          <h2 className="mt-4 text-balance font-display text-3xl font-semibold sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-ink/75">{t.about.body}</p>
        </div>

        <div className="flex flex-col gap-6">
          {points.map((p, i) => (
            <div key={i} className="border-l-2 border-teal/40 pl-5">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{p.body}</p>
            </div>
          ))}

          <a
            href={SITE.certificateUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/50 hover:shadow-lg hover:shadow-ink/5"
          >
            <BadgeCheck
              size={26}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-teal"
            />
            <span>
              <span className="block font-display text-lg font-semibold text-ink">
                {t.about.registeredTitle}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-ink/65">
                {SITE.legalName} · certificate no. {SITE.registrationNumber}, incorporated{' '}
                {SITE.incorporated}, under the Companies Act, 2015.
              </span>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-teal group-hover:underline">
                {t.about.certificateCta}
                <span aria-hidden="true">→</span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
