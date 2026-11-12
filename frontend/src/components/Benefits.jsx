import { ArrowRight, Check, HeartHandshake, Languages, Laptop, MessageSquareText, ScanText, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const GAPS = [
  {
    gap: 'Big translation tools treat Lingala, Hausa or Yoruba as an afterthought.',
    fix: 'Every launch language is checked by native speakers, so the result sounds like a person said it.',
  },
  {
    gap: 'You need one app for typing, another for voice, another for signs or documents.',
    fix: 'Text, voice, camera and document translation live in one place, in the middle of the conversation.',
  },
  {
    gap: 'Hiring an interpreter is slow, expensive and hard to arrange at short notice.',
    fix: 'Conversation mode keeps a real dialogue moving back and forth, as it happens.',
  },
  {
    gap: 'Tourist phrasebooks do not help at the clinic, the market or the school gate.',
    fix: 'Travel, trade, health and learning are the situations YasTalk is designed around.',
  },
  {
    gap: 'You cannot tell whether a translation is natural or quietly embarrassing.',
    fix: 'Context-aware phrasing and human review catch idiom, tone and local usage before you send it.',
  },
];

const BENEFITS = [
  { Icon: MessageSquareText, title: 'Understood, not just translated', body: 'Phrases come out the way people actually speak, so the conversation keeps its warmth.' },
  { Icon: Laptop, title: 'One app for every way you talk', body: 'Type, speak, point the camera or bring a document. No switching tools.' },
  { Icon: Languages, title: 'Built for daily life', body: 'Markets, clinics, classrooms, family calls and borders, not only holiday menus.' },
  { Icon: ScanText, title: 'See it and hear it', body: 'Camera translation reads signs and pages, while voice carries the answer back.' },
  { Icon: HeartHandshake, title: 'A team that answers', body: 'Write to us in any launch language and a person replies. Feedback shapes what we build.' },
  { Icon: Sparkles, title: 'Always moving forward', body: 'New languages and tools are added as the app grows, without changing how it works.' },
];

// The argument for YasTalk: the gaps people live with, and what changes when they close.
export default function Benefits() {
  return (
    <section id="benefits" className="relative isolate overflow-hidden band-lagoon px-5 py-20 sm:px-8 sm:py-28">
      <div className="dot-grid absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(80%_70%_at_50%_30%,black,transparent)]" aria-hidden="true" />

      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <SectionHeading
            title="The gaps we close"
            subtitle="Most of us have felt one of these. YasTalk is built from the answer side of every one of them."
          />
        </div>

        <ul className="mt-12 space-y-4">
          {GAPS.map((item, i) => (
            <Reveal
              as="li"
              key={item.gap}
              delay={i * 0.05}
              className="grid overflow-hidden rounded-3xl border border-ink/10 bg-white/70 shadow-sm md:grid-cols-2"
            >
              <div className="flex gap-4 border-b border-ink/10 p-6 md:border-b-0 md:border-r">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rust/10 text-rust">
                  <X size={17} strokeWidth={2.5} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-rust/80">The gap</p>
                  <p className="mt-1 text-ink/75">{item.gap}</p>
                </div>
              </div>
              <div className="flex gap-4 bg-gradient-to-br from-mint/40 to-sun/30 p-6">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-leaf text-white">
                  <Check size={17} strokeWidth={3} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal">With YasTalk</p>
                  <p className="mt-1 font-medium text-ink">{item.fix}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20">
          <SectionHeading
            title="What you get from day one"
            subtitle="The benefits that matter in a real conversation, not on a feature sheet."
          />
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ Icon, title, body }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 0.04}
              className="group rounded-3xl border border-ink/10 bg-white/80 p-6 transition-transform hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-leaf/15 via-lagoon/15 to-gold/20 text-teal">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-ink/70">{body}</p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl border border-ink/10 bg-ink px-6 py-6 text-paper sm:px-8">
          <p className="flex-1 font-display text-xl">
            Words should bring people closer, never leave them out.
          </p>
          <Link
            to="/app"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            See how it works <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
