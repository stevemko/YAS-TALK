import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Coins,
  CreditCard,
  Globe2,
  Heart,
  Landmark,
  Languages,
  Receipt,
  Server,
  Smartphone,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { fetchDonationConfig } from '../api/client';
import BankPanel from '../components/donate/BankPanel';
import CardPanel from '../components/donate/CardPanel';
import CryptoPanel from '../components/donate/CryptoPanel';
import MpesaPanel from '../components/donate/MpesaPanel';
import PaybillPanel from '../components/donate/PaybillPanel';
import { LogoMark } from '../components/Logo';
import Reveal from '../components/Reveal';
import { SITE } from '../config/site';

const METHODS = [
  { key: 'mpesa', label: 'M-Pesa', Icon: Smartphone },
  { key: 'paybill', label: 'Paybill', Icon: Receipt },
  { key: 'bank', label: 'Bank', Icon: Landmark },
  { key: 'card', label: 'Card', Icon: CreditCard },
  { key: 'crypto', label: 'Crypto', Icon: Coins },
];

// The big picture: where this project is going and why support keeps it moving.
const AMBITIONS = [
  {
    Icon: Target,
    title: 'A translator in every pocket',
    body: 'A student in Kinshasa, a trader in Kano and a nurse in Nairobi should be able to understand each other without paying for a special device or a human interpreter.',
  },
  {
    Icon: Globe2,
    title: 'The languages big tools skip',
    body: 'We build for Lingala, Swahili, Hausa, Yoruba, Amharic, Arabic and the languages global products treat as an afterthought. Native speakers check every translation.',
  },
  {
    Icon: Users,
    title: 'Built with, not just for',
    body: 'Community interpreters, teachers and early users shape what we build next. Support pays the people who review, record and test in their own languages.',
  },
];

const WHAT_IT_BUILDS = [
  { Icon: Languages, title: 'Native-speaker reviewers', body: 'People who grew up speaking these languages check every translation, so it sounds natural, not just correct.' },
  { Icon: Server, title: 'Servers that keep up', body: 'Real-time voice translation costs money to run for every conversation we carry.' },
  { Icon: Globe2, title: 'The next languages', body: 'Each new language opens the door to a whole community that big tools overlook.' },
  { Icon: Sparkles, title: 'Access for learners and community groups', body: 'We keep the core experience within reach of students, schools and the organisations that serve them.' },
];

const STEPS = [
  { title: 'Choose your amount', body: 'Give from KSh 5. There is no upper limit, so you can support at the level that fits you.' },
  { title: 'Approve on your phone', body: 'With M-Pesa, a prompt arrives on your Safaricom line. Enter your PIN and the gift is confirmed in seconds.' },
  { title: 'Tell others', body: 'A gift goes further when it is shared. Send the donate page to someone who believes in being understood.' },
];

function methodOn(config, key) {
  if (key === 'bank') return true; // always shown, either with details or a setup note
  return Boolean(config.methods[key]);
}

export default function Donate() {
  const [params] = useSearchParams();
  const [config, setConfig] = useState(null);
  const [failed, setFailed] = useState(false);
  const [method, setMethod] = useState(null);
  const [amount, setAmount] = useState(() => {
    const requested = params.get('amount') || '';
    return /^\d{1,9}$/.test(requested) && Number(requested) >= 5 ? String(Number(requested)) : '500';
  });
  const [donor, setDonor] = useState({ name: '', email: '', message: '', anonymous: false });

  useEffect(() => {
    let cancelled = false;
    fetchDonationConfig()
      .then((c) => {
        if (cancelled) return;
        setConfig(c);
        setMethod(METHODS.find((m) => methodOn(c, m.key))?.key || 'bank');
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const noOnlineMethod = useMemo(
    () => config && !config.methods.mpesa && !config.methods.paybill && !config.methods.card && !config.methods.crypto,
    [config]
  );

  const onKey = (e) => {
    const enabled = METHODS.filter((m) => methodOn(config, m.key)).map((m) => m.key);
    const i = enabled.indexOf(method);
    if (e.key === 'ArrowRight') setMethod(enabled[(i + 1) % enabled.length]);
    if (e.key === 'ArrowLeft') setMethod(enabled[(i - 1 + enabled.length) % enabled.length]);
  };

  return (
    <div className="bg-night text-paper">
      {/* ---------- the appeal ---------- */}
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
        <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10" />
        <LogoMark className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-[30rem] -translate-y-1/2 opacity-[0.07]" />

        <div className="mx-auto max-w-6xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm font-semibold text-gold">
            <Heart size={15} className="fill-gold" aria-hidden="true" /> Support YasTalk
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
            Help every conversation <span className="text-logo-gradient">find its language</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
            YasTalk exists so that no one is left out of a conversation because of the language they
            were born into. We are building a translator that works for the languages and places the
            big products overlook, and every gift moves that work forward.
          </p>

          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {AMBITIONS.map(({ Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="rounded-3xl border border-paper/12 bg-paper/5 p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- what it builds + the form ---------- */}
      <section className="relative px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="lg:pt-4">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              What your support builds
            </h2>
            <p className="mt-4 max-w-xl text-paper/75">
              Gifts are used for the work that makes translation trustworthy: people, servers and the
              patient recording and review behind every new language.
            </p>

            <ul className="mt-8 space-y-6">
              {WHAT_IT_BUILDS.map(({ Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold">{title}</p>
                    <p className="mt-1 text-paper/70">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-10 border-l-2 border-gold pl-4 font-display text-xl italic text-paper/90">
              A gift of any size helps. Giving starts at KSh 5, and there is no maximum.
            </p>

            <ol className="mt-10 space-y-5">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span aria-hidden="true" className="font-display text-3xl font-semibold leading-none text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{step.title}</p>
                    <p className="mt-1 text-paper/70">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* ---------- the form ---------- */}
          <Reveal className="rounded-[2rem] bg-paper p-5 text-ink shadow-2xl shadow-black/40 sm:p-8">
            <h2 className="font-display text-2xl font-semibold">Make a donation</h2>
            <p className="mt-1 text-ink/65">
              No account needed. Give from KSh 5 with M-Pesa, and leave your details only if you
              would like a thank-you.
            </p>

            {failed && (
              <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
                We could not load the donation options. Please refresh the page, or write to{' '}
                <a href="mailto:Info@yastalk.com" className="font-semibold underline">Info@yastalk.com</a>.
              </p>
            )}
            {!config && !failed && <div className="mt-6 h-72 animate-pulse rounded-2xl bg-ink/5" />}

            {config && (
              <>
                {noOnlineMethod && (
                  <p role="status" className="mt-4 rounded-xl border border-gold/50 bg-gold/10 p-4 text-ink">
                    M-Pesa giving is being connected. Bank details are being set up as well, so for
                    now the quickest way to give is to write to us and we will arrange it with you.
                  </p>
                )}

                <div
                  role="tablist"
                  aria-label="Ways to give"
                  onKeyDown={onKey}
                  className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5"
                >
                  {METHODS.map(({ key, label, Icon }) => {
                    const on = methodOn(config, key);
                    const selected = method === key;
                    return (
                      <button
                        key={key}
                        role="tab"
                        type="button"
                        id={`tab-${key}`}
                        aria-selected={selected}
                        aria-controls={`panel-${key}`}
                        aria-disabled={!on}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => on && setMethod(key)}
                        className={`flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                          selected
                            ? 'border-ink bg-ink text-paper'
                            : on
                              ? 'border-ink/20 bg-white text-ink hover:border-gold'
                              : 'cursor-not-allowed border-dashed border-ink/20 bg-transparent text-ink/40'
                        }`}
                      >
                        <Icon size={20} aria-hidden="true" />
                        {label}
                        {!on && <span className="-mt-1 text-xs font-normal">Soon</span>}
                      </button>
                    );
                  })}
                </div>

                <div
                  role="tabpanel"
                  id={`panel-${method}`}
                  aria-labelledby={`tab-${method}`}
                  className="mt-7 border-t border-ink/10 pt-7"
                >
                  {method === 'mpesa' && (
                    <MpesaPanel config={config} amount={amount} setAmount={setAmount} donor={donor} setDonor={setDonor} />
                  )}
                  {method === 'card' && (
                    <CardPanel config={config} amount={amount} setAmount={setAmount} donor={donor} setDonor={setDonor} />
                  )}
                  {method === 'paybill' && config.paybill && <PaybillPanel paybill={config.paybill} />}
                  {method === 'bank' && <BankPanel bank={config.bank} />}
                  {method === 'crypto' && config.crypto && (
                    <CryptoPanel crypto={config.crypto} donor={donor} setDonor={setDonor} />
                  )}
                </div>
              </>
            )}
          </Reveal>
        </div>
      </section>

      {/* ---------- closing ---------- */}
      <section className="relative isolate overflow-hidden border-t border-paper/10 px-5 py-16 sm:px-8">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_20%_0%,rgba(242,182,50,0.14),transparent_70%)]" />
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
              A gift today, more conversations tomorrow.
            </h2>
            <p className="mt-4 text-paper/75">
              Thank you for believing that being understood should not depend on which language you
              were born into. Write to{' '}
              <a href="mailto:Info@yastalk.com" className="font-medium text-gold underline underline-offset-4">
                Info@yastalk.com
              </a>{' '}
              if you would like to give in another way, or talk to us about supporting a whole
              language community.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-semibold text-paper transition-colors hover:border-gold hover:text-gold"
            >
              Join the launch <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition-transform hover:scale-[1.02]"
            >
              <Heart size={17} className="fill-ink" aria-hidden="true" /> Talk to us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
