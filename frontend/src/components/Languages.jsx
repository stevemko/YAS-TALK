import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const LIST = [
  { name: 'English', native: 'English', region: 'Global and East Africa', body: 'The global bridge of business, technology and international diplomacy.', dot: 'bg-sky' },
  { name: 'Amharic', native: 'አማርኛ', region: 'Ethiopia and the Horn', body: 'One of Africa’s oldest written languages, carrying centuries of literature and trade.', dot: 'bg-[#7c9b3f]' },
  { name: 'Arabic', native: 'العربية', region: 'Middle East and North Africa', body: 'A historic language linking trade routes, scholarship and modern networks.', dot: 'bg-[#e0712e]', rtl: true },
  { name: 'French', native: 'Français', region: 'Central and West Africa, global', body: 'Connecting Francophone communities, commerce and culture worldwide.', dot: 'bg-leaf' },
  { name: 'Hausa', native: 'Hausa', region: 'West Africa and the Sahel', body: 'A major trade language uniting markets from Nigeria to Niger and beyond.', dot: 'bg-[#b07a2a]' },
  { name: 'Lingala', native: 'Lingála', region: 'DRC and the Congo Basin', body: 'The heartbeat of Central African music, storytelling, trade and unity.', dot: 'bg-lagoon' },
  { name: 'Portuguese', native: 'Português', region: 'Lusophone Africa and beyond', body: 'Linking Angola, Mozambique and global Portuguese-speaking communities.', dot: 'bg-[#2f7d5c]' },
  { name: 'Spanish', native: 'Español', region: 'Europe, Africa and the Americas', body: 'A truly global language connecting markets, media and millions of families.', dot: 'bg-[#c8553d]' },
  { name: 'Swahili', native: 'Kiswahili', region: 'East Africa and beyond', body: 'A fast-growing lingua franca joining millions across East African markets.', dot: 'bg-gold' },
  { name: 'Yoruba', native: 'Yorùbá', region: 'West Africa and the diaspora', body: 'A tonal language rich in philosophy, music and a worldwide diaspora.', dot: 'bg-[#8a5d00]' },
  { name: 'Kinyarwanda', native: 'Ikinyarwanda', region: 'Rwanda and the Great Lakes', body: 'Rwanda’s unifying national language, shared across the Great Lakes region.', dot: 'bg-[#2f6fb0]' },
  { name: 'Luganda', native: 'Luganda', region: 'Uganda and Buganda', body: 'The voice of Buganda and one of Uganda’s most widely spoken languages.', dot: 'bg-[#7a8f2a]' },
  { name: 'Oromo', native: 'Afaan Oromoo', region: 'Ethiopia and the Horn', body: 'Ethiopia’s largest language community, carried through markets, radio and trade.', dot: 'bg-[#c76b1f]' },
  { name: 'Hindi', native: 'हिन्दी', region: 'India and the diaspora', body: 'One of the world’s most spoken languages, linking India with its global diaspora.', dot: 'bg-[#b04a2f]' },
  { name: 'Mandarin Chinese', native: '中文', region: 'China and East Asia', body: 'The world’s most spoken first language, central to trade and technology.', dot: 'bg-[#b83232]' },
];

export default function Languages() {
  const { t } = useLanguage();
  return (
    <section id="languages" className="relative isolate overflow-hidden bg-paper px-5 py-20 sm:px-8 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(45%_50%_at_92%_0%,rgba(40,188,192,0.16),transparent_70%),radial-gradient(40%_45%_at_4%_100%,rgba(22,167,101,0.12),transparent_70%)]"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t.languages.title} subtitle={t.languages.subtitle} />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {LIST.map((l, i) => (
            <Reveal
              as="li"
              key={l.name}
              delay={(i % 5) * 0.05}
              className="group flex flex-col rounded-3xl border border-ink/10 bg-gradient-to-b from-white to-paper-soft/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-lg hover:shadow-ink/5"
            >
              <span className="flex items-center gap-2 text-sm text-ink/60">
                <span className={`h-2.5 w-2.5 rounded-full ${l.dot} ring-2 ring-white`} aria-hidden="true" />
                {l.region}
              </span>
              <p className="mt-5 font-display text-3xl font-semibold text-ink">
                <span dir={l.rtl ? 'rtl' : 'ltr'} lang={l.rtl ? 'ar' : undefined}>
                  {l.native}
                </span>
              </p>
              {l.native !== l.name && <p className="mt-1 text-sm font-medium text-ink/55">{l.name}</p>}
              <p className="mt-4 text-sm leading-relaxed text-ink/70">{l.body}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            to="/languages"
            className="inline-flex items-center gap-2 font-medium text-ink underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-teal"
          >
            {t.roadmap.viewAll} <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition-colors hover:text-teal"
          >
            Missing your language? Tell us
          </a>
        </Reveal>
      </div>
    </section>
  );
}
