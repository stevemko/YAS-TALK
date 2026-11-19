import { useCopy } from '../i18n/homeCopy';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// Real screenshots from the app, each in a phone frame.
const SHOTS = ['chat-dark.webp', 'status.webp', 'profile.webp', 'preferences.webp'];

export default function AppGallery({ className = '', eyebrow }) {
  const { gallery } = useCopy();

  return (
    <section id="gallery" className={`relative isolate overflow-hidden bg-paper px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-24 -z-10 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
      />
      <div className="mx-auto max-w-6xl">
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
        )}
        <SectionHeading title={gallery.title} subtitle={gallery.subtitle} />

        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:items-start lg:gap-7 lg:overflow-visible lg:px-0">
          {SHOTS.map((file, i) => (
            <Reveal
              as="li"
              key={file}
              delay={i * 0.07}
              className={`w-[13.5rem] shrink-0 snap-center lg:w-auto ${i % 2 ? 'lg:mt-14' : ''}`}
            >
              <figure className="group">
                <div className="relative aspect-[9/17] overflow-hidden rounded-[2.1rem] border border-ink/10 bg-ink p-1.5 shadow-2xl shadow-ink/25 transition-transform duration-300 group-hover:-translate-y-2">
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-2.5 z-10 h-3.5 w-16 -translate-x-1/2 rounded-full bg-black/70"
                  />
                  <img
                    src={`/images/app/${file}`}
                    alt={gallery.shots[i]}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full rounded-[1.65rem] object-cover object-top"
                  />
                </div>
                <figcaption className="mt-4 text-center text-sm font-medium text-ink/75">
                  {gallery.shots[i]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
