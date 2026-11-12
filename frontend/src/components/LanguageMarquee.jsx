import { LogoMark } from './Logo';

// A slow ribbon of greetings in every launch language, separated by the logo mark.
const WORDS = [
  { w: 'Hello', l: 'English' },
  { w: 'ሰላም', l: 'አማርኛ' },
  { w: 'مرحباً', l: 'العربية', rtl: true },
  { w: 'Bonjour', l: 'Français' },
  { w: 'Sannu', l: 'Hausa' },
  { w: 'Mbote', l: 'Lingála' },
  { w: 'Olá', l: 'Português' },
  { w: 'Hola', l: 'Español' },
  { w: 'Habari', l: 'Kiswahili' },
  { w: 'Bawo ni', l: 'Yorùbá' },
  { w: 'Thank you', l: 'English' },
  { w: 'አመሰግናለሁ', l: 'አማርኛ' },
  { w: 'شكراً', l: 'العربية', rtl: true },
  { w: 'Merci', l: 'Français' },
  { w: 'Na gode', l: 'Hausa' },
  { w: 'Matondi', l: 'Lingála' },
  { w: 'Obrigado', l: 'Português' },
  { w: 'Gracias', l: 'Español' },
  { w: 'Asante', l: 'Kiswahili' },
  { w: 'Ẹ ṣé', l: 'Yorùbá' },
];

function Row({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {WORDS.map((item) => (
        <li key={item.w} className="flex items-center">
          <span className="flex items-baseline gap-3 px-8">
            <span className="font-display text-3xl font-semibold text-ink sm:text-4xl" dir={item.rtl ? 'rtl' : 'ltr'}>
              {item.w}
            </span>
            <span className="text-xs text-ink/50">{item.l}</span>
          </span>
          <LogoMark className="h-5 opacity-80" />
        </li>
      ))}
    </ul>
  );
}

export default function LanguageMarquee() {
  return (
    <div
      className="marquee overflow-hidden border-y border-ink/10 bg-gradient-to-r from-sun/40 via-paper to-mint/50 py-6"
      dir="ltr"
      aria-label="Hello in every launch language"
    >
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
