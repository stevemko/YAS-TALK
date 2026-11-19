import { useCallback, useEffect, useState } from 'react';
import { fetchPlans } from '../api/client';
import { FALLBACK_PLANS, PLAN_COPY, planName } from './plans';

// Prices barely change, so keep them for the whole visit instead of refetching per page.
let cached = null;

const ORDER = ['free', 'premium'];

function build(apiPlans) {
  const byKey = new Map((apiPlans || []).map((p) => [p.key, p]));
  return ORDER.map((key) => {
    const copy = PLAN_COPY[key] || {};
    const api = byKey.get(key) || FALLBACK_PLANS.find((p) => p.key === key) || {};
    return {
      key,
      amount: Number(api.amount) || 0,
      usd: key === 'premium' ? Number(api.usd) || 4.99 : 0,
      name: planName(key),
      tagline: copy.tagline || '',
      billing: copy.billing || '',
      features: copy.features || [],
      featured: Boolean(copy.featured),
    };
  });
}

export function usePlans() {
  const [plans, setPlans] = useState(cached || build(FALLBACK_PLANS));
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cached && attempt === 0) return undefined;
    let cancelled = false;
    fetchPlans()
      .then((data) => {
        cached = build(data.plans);
        if (!cancelled) {
          setPlans(cached);
          setError(false);
        }
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const reload = useCallback(() => {
    setError(false);
    setAttempt((a) => a + 1);
  }, []);

  return { plans, error, reload };
}
