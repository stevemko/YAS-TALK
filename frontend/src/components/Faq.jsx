import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// Plain <details> elements: keyboard and screen-reader friendly with no extra code.
const QUESTIONS = [
  { q: 'When can I download the app?', a: 'YasTalk is opening in early access. Join the waitlist and we will email you the moment it is ready.' },
  { q: 'Which languages does YasTalk support?', a: 'English, Amharic, Arabic, French, Hausa, Lingala, Portuguese, Spanish, Swahili, Yoruba, Kinyarwanda, Luganda, Oromo, Hindi and Mandarin Chinese are live now. Russian, German, Italian, Kirundi and Somali are next.' },
  { q: 'Does it need an internet connection?', a: 'Yes. YasTalk translates live, so the app needs an internet connection. The website is always free to browse.' },
  { q: 'How do I pay for a plan?', a: 'Subscriptions are bought only inside the app. Download YasTalk, create an account, then choose and pay for your plan there. This website simply shows the plans; no payment happens here.' },
  { q: 'Do you keep my payment details?', a: 'No. We never see your M-Pesa PIN. We keep only the amount, the date and the M-Pesa receipt code.' },
  { q: 'Can I support YasTalk without subscribing?', a: 'Yes. Support YasTalk by bank payment — give any amount you can. Write to Info@yastalk.com and we will share the account details with you directly.' },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-paper px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading title="Questions, answered" subtitle="Cannot find what you need? Send us a message below." />
        <Reveal>
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {QUESTIONS.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown size={20} className="shrink-0 text-ink/50 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 max-w-prose leading-relaxed text-ink/70">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
