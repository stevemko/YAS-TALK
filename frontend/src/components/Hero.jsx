import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Heart, Languages, MessagesSquare, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { APP_LANGUAGES } from '../i18n/translations';
import { useCopy } from '../i18n/homeCopy';
import PhoneMockup from './PhoneMockup';
import StoreBadges from './StoreBadges';
import { CameraScreen, ConversationScreen, VoiceScreen } from './AppScreens';

const SCREENS = [ConversationScreen, VoiceScreen, CameraScreen];

// Little translation bubbles that hover around the phone: the launch languages, at a glance.
const CHIPS = [
  { text: 'ሰላም!', lang: 'አማርኛ', dot: 'bg-[#7c9b3f]', pos: 'left-0 top-[14%] sm:-left-10', delay: '0s' },
  { text: 'Mbote!', lang: 'Lingála', dot: 'bg-leaf', pos: 'left-1 top-[38%] sm:-left-14', delay: '0.8s' },
  { text: 'Habari yako?', lang: 'Kiswahili', dot: 'bg-gold', pos: 'right-0 top-[40%] sm:-right-14', delay: '1.2s' },
  { text: 'Bonjour !', lang: 'Français', dot: 'bg-sky', pos: 'left-1 bottom-[16%] sm:-left-12', delay: '2.4s' },
  { text: 'Bawo ni?', lang: 'Yorùbá', dot: 'bg-[#8a5d00]', pos: 'right-1 bottom-[6%] sm:-right-8', delay: '3s' },
  { text: 'مرحباً', lang: 'العربية', dot: 'bg-lagoon', pos: 'right-2 top-[6%] sm:-right-6', delay: '3.6s', rtl: true },
];

export default function Hero() {
  const { t } = useLanguage();
  const copy = useCopy();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [relayIndex, setRelayIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % SCREENS.length), 5200);
    return () => clearInterval(id);
  }, [reduce, paused]);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setRelayIndex((i) => (i + 1) % t.hero.relayWords.length), 2400);
    return () => clearInterval(id);
  }, [reduce, t.hero.relayWords.length]);

  const relayWord = t.hero.relayWords[relayIndex];
  const relayLang = APP_LANGUAGES[relayIndex];

  const Screen = SCREENS[index];
  const captions = [t.appPage.screen1Title, t.appPage.screen2Title, t.appPage.screen3Title];

  // "Say it once. Be understood everywhere." -> the second sentence gets the brand gradient.
  const sentences = t.hero.title.split(/(?<=[.!?。])\s+/);
  const first = sentences.length > 1 ? sentences[0] : t.hero.title;
  const rest = sentences.length > 1 ? sentences.slice(1).join(' ') : '';

  const trustIcons = [Languages, MessagesSquare, Zap];

  return (
    <section className="relative isolate overflow-hidden bg-paper text-ink">
      <div className="hero-aurora absolute inset-0 -z-10" aria-hidden="true" />
      <div className="dot-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pb-28 lg:pt-20">
        {/* ---------- copy ---------- */}
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/70 px-4 py-1.5 text-sm text-ink/80 backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
            </span>
            {copy.hero.badge}
          </p>

          <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.04] text-balance sm:text-6xl lg:text-[4.4rem]">
            <span className="block">{first}</span>
            {rest && <span className="text-logo-gradient-deep block">{rest}</span>}
          </h1>

          {/* The relay: one phrase, every language */}
          <div className="mt-5" role="img" aria-label={t.hero.relayLabel}>
            <div className="flex min-h-10 items-center font-display text-lg text-ink/85 sm:min-h-9 sm:text-2xl" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={relayWord}
                  dir={relayLang?.rtl ? 'rtl' : 'ltr'}
                  className="block w-full text-pretty rtl:text-right"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  {relayWord}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="text-sm text-ink/55">{t.hero.relayLabel}</p>
          </div>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{t.hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-ink shadow-lg shadow-gold/30 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {t.hero.ctaPrimary} <ArrowRight size={18} aria-hidden="true" className="rtl:rotate-180" />
            </a>
            <Link
              to="/pricing"
              className="rounded-full border border-ink/25 bg-white/50 px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
            >
              {copy.hero.plans}
            </Link>
          </div>
          <Link
            to="/donate"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink/70 underline decoration-gold-deep/60 underline-offset-4 transition-colors hover:text-teal"
          >
            <Heart size={15} aria-hidden="true" /> {copy.hero.support}
          </Link>

          <StoreBadges className="mt-9" />

          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink/10 pt-6 text-sm text-ink/70">
            {copy.hero.trust.map((item, i) => {
              const Icon = trustIcons[i];
              return (
                <li key={item} className="flex items-center gap-2">
                  <Icon size={16} className="text-teal" aria-hidden="true" /> {item}
                </li>
              );
            })}
          </ul>
        </div>

        {/* ---------- phone slider ---------- */}
        <div
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-md"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {CHIPS.map((c) => (
            <div
              key={c.text}
              aria-hidden="true"
              className={`float-y absolute z-20 flex items-center gap-2.5 rounded-2xl border border-ink/10 bg-white/90 px-3.5 py-2 shadow-xl shadow-ink/10 backdrop-blur ${c.pos} ${
                c.rtl ? 'hidden sm:flex' : ''
              }`}
              style={{ animationDelay: c.delay }}
            >
              <span className={`h-2 w-2 rounded-full ${c.dot}`} />
              <span>
                <span className="block text-sm font-semibold leading-tight text-ink" dir={c.rtl ? 'rtl' : 'ltr'}>
                  {c.text}
                </span>
                <span className="block text-[11px] leading-tight text-ink/55">{c.lang}</span>
              </span>
            </div>
          ))}

          <PhoneMockup className="sm:w-[290px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                className="h-full"
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <Screen />
              </motion.div>
            </AnimatePresence>
          </PhoneMockup>

          <div className="mt-7 flex flex-col items-center gap-3">
            <p className="text-sm text-ink/70" aria-live="polite">
              {captions[index]}
            </p>
            <div className="flex gap-2" role="group" aria-label="App screens">
              {SCREENS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={captions[i]}
                  aria-current={i === index}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-8 bg-gold' : 'w-2 bg-ink/20 hover:bg-ink/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
