// The two plans the app ships with. Keys must match PLANS in the backend
// (core/payment_views.py). Prices are owned by the server and read from
// GET /api/payments/plans/; the copy below is what each card explains.
export const BILLING_LABEL = 'per month';

export const PLAN_COPY = {
  free: {
    name: 'Freemium',
    tagline: 'Everything you need to start talking',
    billing: 'Free forever',
    features: [
      'Unlimited non-translated text and group messaging',
      '25 translated text messages per 90-minute period, then a 90-minute waiting period',
      'Audio up to 3 minutes, plus 4 translated voice notes up to 90 seconds each per day',
      'Calls with any Freemium participant last up to 10 minutes, with a warning at 8 minutes',
    ],
  },
  premium: {
    name: 'Premium',
    tagline: 'Unlimited translation and longer calls',
    billing: 'per month',
    featured: true,
    features: [
      'Unlimited translated text messages',
      'Unlimited translated voice notes, up to 90 seconds each',
      'Calls with only Premium participants last up to 45 minutes, with a warning at 43',
      'Live translated calls included for Premium calls up to 45 minutes',
      'Non-translated audio remains limited to 3 minutes',
    ],
  },
};

// Local fallback so the site renders the right plans even before the API answers.
export const FALLBACK_PLANS = [
  { key: 'free', amount: 0, usd: 0 },
  { key: 'premium', amount: 650, usd: 4.99 },
];

export function formatUsd(value) {
  return `$${Number(value).toFixed(2)}`;
}

export function formatKsh(amount) {
  return `KSh ${Number(amount).toLocaleString('en-KE')}`;
}

export function planName(key) {
  return PLAN_COPY[key]?.name || key.charAt(0).toUpperCase() + key.slice(1);
}
