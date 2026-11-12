// What each plan shows on the pricing and checkout pages.
//
// The KEYS (mini, basic, standard, premium) must match PLANS in the backend
// (core/payment_views.py). PRICES are deliberately NOT here: the server owns them
// and the site reads them from GET /api/payments/plans/, so the price on screen
// is always the price that gets charged.
//
// DRAFT COPY: replace the names, taglines and features below with what each
// plan really includes.

export const BILLING_LABEL = 'per month';

// PLACEHOLDER limits: real text/voice lengths will be confirmed before launch.
export const PLAN_COPY = {
  free: {
    name: 'Freemium',
    tagline: 'Try YasTalk before you subscribe',
    billing: 'free forever',
    features: [
      '25 text translations, then a 90-minute reset',
      '4 audio translations, then a 90-minute reset',
      'Every launch language',
      'No card, no subscription',
    ],
  },
  mini: {
    name: 'Mini',
    tagline: 'For quick messages',
    features: [
      'Unlimited translations',
      'Text up to 1,000 characters',
      'Voice notes up to 5 minutes',
      'Every launch language',
    ],
  },
  basic: {
    name: 'Basic',
    tagline: 'For talking, not just typing',
    features: [
      'Everything in Mini',
      'Text up to 2,500 characters',
      'Voice notes up to 10 minutes',
    ],
  },
  standard: {
    name: 'Standard',
    tagline: 'For real conversations',
    features: [
      'Everything in Basic',
      'Text up to 5,000 characters',
      'Voice notes up to 30 minutes',
      'Live conversation & camera translation',
    ],
    featured: true,
  },
  premium: {
    name: 'Premium',
    tagline: 'For everything, wherever you are',
    features: [
      'Everything in Standard',
      'Text up to 10,000 characters',
      'Voice notes up to 60 minutes',
      'Document translation & priority support',
    ],
  },
};

export function formatKsh(amount) {
  return `KSh ${Number(amount).toLocaleString('en-KE')}`;
}

export function planName(key) {
  return PLAN_COPY[key]?.name || key.charAt(0).toUpperCase() + key.slice(1);
}
