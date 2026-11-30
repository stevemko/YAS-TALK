import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { register, login as apiLogin } from '../api/auth';
import { parseApiError } from '../api/client';
import { useAuth } from '../context/AuthContext';
import AuthLayout, {
  Field,
  FormError,
  SubmitButton,
  afterAuthPath,
  authLink,
} from '../components/auth/AuthLayout';

// The server needs at least 10 characters and rejects common passwords,
// so the meter only judges what we can check here.
function strength(password) {
  if (!password) return null;
  if (password.length < 10) {
    return { width: 'w-1/3', color: 'bg-red-500', label: 'Too short: use at least 10 characters.' };
  }
  const mixed = /[a-z]/i.test(password) && /[^a-z]/i.test(password);
  if (password.length >= 12 && mixed) {
    return { width: 'w-full', color: 'bg-green-600', label: 'Strong password.' };
  }
  return {
    width: 'w-2/3',
    color: 'bg-amber-500',
    label: 'Good. Add numbers or symbols, or make it longer, to make it stronger.',
  };
}

export default function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const meter = strength(form.password);

  const handleAccept = (e) => {
    const checked = e.target.checked;
    setAccepted(checked);
    if (checked) setFieldErrors((prev) => ({ ...prev, accept_guidelines: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    // The server records which guidelines version was accepted, so the request must carry it.
    if (!accepted) {
      setFieldErrors({
        accept_guidelines:
          'Tick the box to confirm you have read the Community Guidelines, Privacy Policy and Terms.',
      });
      return;
    }

    setLoading(true);

    const payload = {
      ...form,
      email: form.email.trim(),
      phone: form.phone.trim(),
      accept_guidelines: true,
    };

    try {
      await register(payload);
    } catch (err) {
      const { message, fields } = parseApiError(err);
      setFieldErrors(fields);
      setError(Object.keys(fields).length ? '' : message);
      setLoading(false);
      return;
    }

    try {
      // Registering does not log you in, so do that next.
      const data = await apiLogin(payload.email, form.password);
      login(data);
      const intent = location.state?.intent;
      navigate(afterAuthPath(location.state), {
        replace: true,
        state: intent ? { resume: intent } : undefined,
      });
    } catch {
      navigate('/login', {
        replace: true,
        state: { ...location.state, reason: 'Your account is ready. Log in to continue.' },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Browsing never needs one. You need an account to subscribe, pay or send us a message."
      notice={location.state?.reason}
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" state={location.state} className={authLink}>
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <FormError message={error} />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="First name"
            name="first_name"
            autoComplete="given-name"
            value={form.first_name}
            onChange={handleChange}
            error={fieldErrors.first_name}
            required
          />
          <Field
            label="Last name (optional)"
            name="last_name"
            autoComplete="family-name"
            value={form.last_name}
            onChange={handleChange}
            error={fieldErrors.last_name}
          />
        </div>

        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          required
        />

        <Field
          label="Phone (optional)"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="0712345678"
          hint="So we can reach you about your account. Payment numbers are entered at checkout."
          value={form.phone}
          onChange={handleChange}
          error={fieldErrors.phone}
        />

        <div>
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            hint="At least 10 characters. Avoid common passwords and all-number passwords."
            value={form.password}
            onChange={handleChange}
            error={fieldErrors.password}
            required
          />
          {meter && (
            <div className="mt-3" aria-live="polite">
              <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div className={`h-full rounded-full transition-all ${meter.width} ${meter.color}`} />
              </div>
              <p className="mt-1.5 text-sm text-ink/70">{meter.label}</p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-ink/15 bg-white p-5">
          <p className="font-display text-lg font-semibold text-ink">Read before you continue</p>
          <p className="mt-1 text-sm leading-relaxed text-ink/70">
            Please read the{' '}
            <Link to="/guidelines" target="_blank" rel="noreferrer" className={authLink}>
              Community Guidelines
            </Link>
            {', '}
            <Link to="/privacy" target="_blank" rel="noreferrer" className={authLink}>
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link to="/terms" target="_blank" rel="noreferrer" className={authLink}>
              Terms of Service
            </Link>
            . They explain how to behave on YasTalk and what we do with your information.
          </p>

          <label htmlFor="accept-guidelines" className="mt-4 flex cursor-pointer items-start gap-3">
            <input
              id="accept-guidelines"
              name="accept_guidelines"
              type="checkbox"
              checked={accepted}
              onChange={handleAccept}
              aria-invalid={fieldErrors.accept_guidelines ? 'true' : undefined}
              aria-describedby={fieldErrors.accept_guidelines ? 'accept-guidelines-error' : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-ink/30 accent-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            />
            <span className="text-sm leading-relaxed text-ink/80">
              I have read and accept the Community Guidelines (effective 20 December 2026), the
              Privacy Policy and the Terms of Service.
            </span>
          </label>
          {fieldErrors.accept_guidelines && (
            <p id="accept-guidelines-error" className="mt-2 text-sm text-red-700">
              {fieldErrors.accept_guidelines}
            </p>
          )}
        </div>

        <SubmitButton loading={loading} loadingText="Creating account..." disabled={!accepted}>
          Create account
        </SubmitButton>
      </form>
    </AuthLayout>
  );
}
