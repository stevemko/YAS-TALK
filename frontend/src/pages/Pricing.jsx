import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, CreditCard, Landmark, Loader2, Lock, Smartphone } from 'lucide-react';
import { fetchPaymentStatus, parseApiError, startPlanCheckout } from '../api/client';
import { getMe } from '../api/auth';
import { useAuth, useRequireAuth } from '../context/AuthContext';
import { usePlans } from '../data/usePlans';
import { formatKsh, formatUsd } from '../data/plans';
import { SITE } from '../config/site';

const STEPS = [
  {
    title: 'Create or log in to your account',
    body: 'Your subscription belongs to your YasTalk account, so the app and the website always show the same plan.',
  },
  {
    title: 'Choose Premium',
    body: 'One price, $4.99 a month. Freemium stays free forever and needs no card.',
  },
  {
    title: 'Pay with IntaSend',
    body: 'M-Pesa, card or bank transfer on a secure IntaSend page. You come back here as soon as it clears.',
  },
  {
    title: 'Your plan switches on',
    body: 'Unlimited translation is active immediately for 30 days. Renew any time; days are added, never lost.',
  },
];

function Price({ plan }) {
  if (Number(plan.usd) > 0) {
    return (
      <>
        <span className="text-5xl font-semibold tabular-nums">{formatUsd(plan.usd)}</span>
        <span className="pb-1.5 text-base font-normal text-paper/60">/ month</span>
      </>
    );
  }
  return <span className="text-5xl font-semibold">Free</span>;
}

function PlanCard({ plan, onSubscribe, busy, loggedIn }) {
  const featured = plan.featured;
  return (
    <section
      aria-labelledby={`plan-${plan.key}`}
      className={`relative flex flex-col rounded-[1.75rem] p-6 sm:p-9 ${
        featured ? 'bg-ink text-paper shadow-2xl shadow-ink/20' : 'border border-ink/15 bg-white text-ink'
      }`}
    >
      {featured && (
        <span className="absolute right-6 top-6 rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
          Most popular
        </span>
      )}

      <h2 id={`plan-${plan.key}`} className="font-display text-2xl font-semibold">
        {plan.name}
      </h2>
      <p className={`mt-1 text-sm ${featured ? 'text-paper/60' : 'text-ink/60'}`}>{plan.tagline}</p>

      <p className="mt-7 flex items-end gap-2 font-display leading-none">
        <Price plan={plan} />
      </p>
      <p className={`mt-2 text-sm ${featured ? 'text-paper/60' : 'text-ink/60'}`}>
        {Number(plan.usd) > 0 ? <>Billed as {formatKsh(plan.amount)} at checkout</> : 'No card, no subscription'}
      </p>

      <ul className="mt-7 flex-1 space-y-3 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Check size={17} className={`mt-0.5 shrink-0 ${featured ? 'text-gold' : 'text-teal'}`} aria-hidden="true" />
            <span className={featured ? 'text-paper/85' : 'text-ink/75'}>{feature}</span>
          </li>
        ))}
      </ul>

      {featured ? (
        <button
          type="button"
          onClick={onSubscribe}
          disabled={busy}
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-[#d49622] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-70"
        >
          {busy ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Opening IntaSend…
            </>
          ) : (
            <>
              {loggedIn ? 'Subscribe with IntaSend' : 'Log in to subscribe'}
              <ArrowRight size={17} aria-hidden="true" className="rtl:rotate-180" />
            </>
          )}
        </button>
      ) : (
        <a
          href={SITE.appUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
        >
          Open the app <ArrowRight size={17} aria-hidden="true" className="rtl:rotate-180" />
        </a>
      )}
    </section>
  );
}

function CheckoutBanner({ state, message }) {
  if (!state) return null;
  const styles = {
    checking: 'border-ink/15 bg-white text-ink',
    success: 'border-leaf/40 bg-leaf/10 text-ink',
    failed: 'border-red-300 bg-red-50 text-red-900',
    pending: 'border-gold/50 bg-gold/10 text-ink',
  };
  const copy = {
    checking: 'Confirming your payment with IntaSend… This page updates by itself.',
    success: 'Payment complete. Premium is active on your account.',
    failed: message || 'That payment did not go through. You can try again below.',
    pending: 'IntaSend is still processing this payment. Refresh in a minute, or check your email for the receipt.',
  };
  return (
    <div role="status" className={`mt-8 flex items-start gap-3 rounded-2xl border p-4 text-sm ${styles[state]}`}>
      {state === 'checking' && <Loader2 size={18} className="mt-0.5 shrink-0 animate-spin" aria-hidden="true" />}
      <p>{copy[state]}</p>
    </div>
  );
}

export default function Pricing() {
  const { plans } = usePlans();
  const { user, updateUser } = useAuth();
  const requireAuth = useRequireAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const paymentId = params.get('payment');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [checkout, setCheckout] = useState(paymentId ? 'checking' : null);
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const started = useRef(false);

  const subscribe = useCallback(async () => {
    if (busy) return;
    if (!requireAuth({ type: 'subscribe', plan: 'premium' }, 'Log in or create an account to pay for Premium.')) {
      return;
    }
    setBusy(true);
    setError('');
    try {
      const { checkout_url: checkoutUrl } = await startPlanCheckout('premium');
      window.location.assign(checkoutUrl);
    } catch (err) {
      setError(parseApiError(err).message);
      setBusy(false);
    }
  }, [busy, requireAuth]);

  // Coming back from the login page to finish a subscription.
  useEffect(() => {
    if (started.current) return;
    if (location.state?.resume?.type === 'subscribe' && user) {
      started.current = true;
      subscribe();
    }
  }, [location.state, user, subscribe]);

  // IntaSend redirects back to /pricing?payment=<id>; poll until it settles.
  useEffect(() => {
    if (!paymentId) return undefined;
    let cancelled = false;
    let timer;
    let tries = 0;
    const poll = async () => {
      tries += 1;
      try {
        const result = await fetchPaymentStatus(paymentId);
        if (cancelled) return;
        if (result.status === 'success') {
          setCheckout('success');
          // Pull the new subscription so the "Premium is active" pill appears now.
          getMe().then(updateUser).catch(() => {});
          navigate('/pricing', { replace: true });
          return;
        }
        if (result.status === 'failed') {
          setCheckout('failed');
          setCheckoutMessage(result.message || '');
          return;
        }
      } catch {
        /* keep polling; the webhook may still land */
      }
      if (tries >= 40) {
        if (!cancelled) setCheckout('pending');
        return;
      }
      timer = setTimeout(poll, 4000);
    };
    poll();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [paymentId, navigate, updateUser]);

  const premium = plans.find((p) => p.key === 'premium');
  const sub = user?.subscription;
  const premiumActive = Boolean(sub?.active && sub?.plan === 'premium');

  return (
    <div className="bg-paper px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-5xl">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">Plans</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance text-ink sm:text-5xl">
            Start free. Go Premium when you need more.
          </h1>
          <p className="mt-4 text-lg text-ink/70">
            YasTalk has two plans, the same ones you see inside the app. Freemium costs nothing;
            Premium is {premium ? formatUsd(premium.usd) : '$4.99'} a month for unlimited translation.
          </p>
          {premiumActive && (
            <p className="mt-4 inline-flex rounded-full border border-leaf/40 bg-leaf/10 px-4 py-2 text-sm font-medium text-ink">
              Premium is active on your account until{' '}
              {new Date(sub.active_until).toLocaleDateString(undefined, {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
              .
            </p>
          )}
        </header>

        <CheckoutBanner state={checkout} message={checkoutMessage} />

        {error && (
          <p role="alert" className="mt-8 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
            {error}
          </p>
        )}

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <PlanCard key={plan.key} plan={plan} onSubscribe={subscribe} busy={busy} loggedIn={Boolean(user)} />
          ))}
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/60">
          <span className="inline-flex items-center gap-2">
            <Lock size={15} aria-hidden="true" /> Secure checkout by IntaSend
          </span>
          <span className="inline-flex items-center gap-2">
            <Smartphone size={15} aria-hidden="true" /> M-Pesa
          </span>
          <span className="inline-flex items-center gap-2">
            <CreditCard size={15} aria-hidden="true" /> Card
          </span>
          <span className="inline-flex items-center gap-2">
            <Landmark size={15} aria-hidden="true" /> Bank transfer
          </span>
        </p>
        <p className="mt-2 max-w-3xl text-sm text-ink/55">
          Premium is priced in US dollars and charged in Kenyan shillings at today&apos;s rate. Payments
          settle directly to the YasTalk bank account through IntaSend. We never see your card number
          or M-Pesa PIN.
        </p>

        <section aria-labelledby="how-heading" className="mt-16 max-w-3xl">
          <h2 id="how-heading" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            How subscribing works
          </h2>
          <ol className="mt-6 space-y-6">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span aria-hidden="true" className="font-display text-3xl font-semibold leading-none text-gold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-ink/70">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-ink/70">
            Browsing this website never needs an account. Questions?{' '}
            <Link to="/#contact" className="font-medium text-ink underline decoration-gold underline-offset-4">
              Contact us
            </Link>{' '}
            or{' '}
            <Link to="/donate" className="font-medium text-ink underline decoration-gold underline-offset-4">
              support the project
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
