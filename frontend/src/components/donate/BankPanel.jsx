import { Mail } from 'lucide-react';
import { CopyButton, secondaryBtn } from './shared';

const ROWS = [
  ['bank_name', 'Bank'],
  ['account_name', 'Account name'],
  ['account_number', 'Account number'],
  ['branch', 'Branch'],
  ['swift', 'SWIFT code'],
];

// Bank transfer. Until the account number is set in the backend, this panel explains what is happening.
export default function BankPanel({ bank }) {
  if (!bank?.account_number) {
    return (
      <div>
        <h3 className="font-display text-2xl font-semibold text-ink">Bank transfer</h3>
        <p className="mt-2 text-ink/70">
          We are opening a dedicated YasTalk bank account for gifts and grants. The account details
          will appear on this page as soon as the bank has finished setting it up.
        </p>
        <p className="mt-5 text-ink/70">
          Would you like to give by bank transfer now, or set up a recurring gift? Write to us and we
          will arrange it with you directly.
        </p>
        <a
          href="mailto:Info@yastalk.com?subject=Supporting%20YasTalk%20by%20bank%20transfer"
          className={`${secondaryBtn} mt-6`}
        >
          <Mail size={18} aria-hidden="true" /> Email us about a bank transfer
        </a>
      </div>
    );
  }

  const rows = ROWS.filter(([key]) => bank[key]);

  return (
    <div>
      <h3 className="font-display text-2xl font-semibold text-ink">Bank transfer</h3>
      <p className="mt-2 text-ink/70">
        Transfer any amount from your bank or mobile banking app. There is no minimum beyond KSh 5
        and no maximum. Use &ldquo;YasTalk support&rdquo; as the reference so we can thank you.
      </p>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {rows.map(([key, label]) => (
          <div key={key} className="rounded-2xl border border-ink/15 bg-paper-soft/50 p-4">
            <dt className="text-sm text-ink/60">{label}</dt>
            <dd className="mt-1 break-words font-mono text-lg font-medium tracking-wide text-ink">
              {bank[key]}
            </dd>
            <CopyButton value={bank[key]} className="mt-3" />
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm text-ink/55">
        Send us the confirmation message at Info@yastalk.com and we will match it to your gift.
      </p>
    </div>
  );
}
