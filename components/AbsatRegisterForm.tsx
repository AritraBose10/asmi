'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Arrow } from '@/components/Chrome';
import { ABSAT, REGISTRATION_OPEN } from '@/data/absat';
import { SITE } from '@/data/site';

type Status = 'idle' | 'sending' | 'done' | 'error';

const PROGRAMS = [
  'MBA — 2 Years (after a 3-year degree)',
  'MBA — 1 Year (after a 4-year degree)',
] as const;

const TEST_MODE_OPTIONS = ['Online (Remote-Proctored)', 'Test Centre'] as const;

export default function AbsatRegisterForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    // Block empty or whitespace-only submissions before they leave the browser.
    for (const el of Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input[required], select[required]'))) {
      if (el.value.trim() === '') el.setCustomValidity('Please fill in this field.'); else el.setCustomValidity('');
    }
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setStatus('sending');
    setError('');

    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    try {
      const res = await fetch('/api/absat-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      setStatus('done');
      router.push('/thankyou');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  if (status === 'done') {
    return (
      <div className="absat-reg-card absat-reg-success" role="status">
        <svg className="absat-reg-check" viewBox="0 0 64 64" aria-hidden="true" width="52" height="52">
          <circle cx="32" cy="32" r="28" fill="none" stroke="var(--gold)" strokeWidth="2" />
          <path d="M20 33l9 9 16-17" fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2>Registration received!</h2>
        <p className="absat-reg-help">
          Thank you. We'll confirm your ABSAT 2027 registration on the email and
          mobile number you shared. Keep an eye on your inbox — test-date and
          admit-card details follow once the schedule is finalised.
        </p>
        <p className="absat-reg-login" style={{ marginTop: 14 }}>
          Questions? Call{' '}
          <a href={`tel:${ABSAT.helpdeskPhone.replace(/\s/g, '')}`}>{ABSAT.helpdeskPhone}</a>{' '}
          or email{' '}
          <a href={`mailto:${ABSAT.helpdeskEmail ?? SITE.email}`}>{ABSAT.helpdeskEmail ?? SITE.email}</a>.
        </p>
      </div>
    );
  }

  if (!REGISTRATION_OPEN) {
    return (
      <div className="absat-reg-card">
        <h2>ABSAT&nbsp;2027 registration</h2>
        <p className="absat-reg-help" role="status">
          Registration is not open at the moment. Call{' '}
          <a href={`tel:${ABSAT.helpdeskPhone.replace(/\s/g, '')}`}>{ABSAT.helpdeskPhone}</a> or email{' '}
          <a href={`mailto:${ABSAT.helpdeskEmail ?? SITE.email}`}>{ABSAT.helpdeskEmail ?? SITE.email}</a>{' '}
          and we will tell you when it does.
        </p>
      </div>
    );
  }

  return (
    <div className="absat-reg-card">
      <h2>Register for ABSAT&nbsp;2027</h2>
      <p className="absat-reg-status"><strong>Registration is open.</strong> Exact attempt dates are published in the Information Bulletin; we email registered candidates when they are confirmed.</p>
      <p className="absat-reg-help">
        Takes two minutes. Enter your details and we'll send confirmation and
        test-date updates directly to you.
      </p>

      <form className="absat-form" onSubmit={submit}>
        {/* Honeypot */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />

        <p className="consent-notice" style={{ marginTop: 0 }}>
          Please read the <a href="/privacy" target="_blank" rel="noopener">Applicant Privacy Notice</a> before entering your details.
        </p>

        <div className="field">
          <label htmlFor="ar-name">Full name <span aria-hidden="true" style={{ color: 'var(--gold)' }}>*</span></label>
          <input
            id="ar-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            placeholder="Your full name"
          />
        </div>

        <div className="field">
          <label htmlFor="ar-email">Email address <span aria-hidden="true" style={{ color: 'var(--gold)' }}>*</span></label>
          <input
            id="ar-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={120}
            placeholder="you@example.com"
          />
        </div>

        <div className="field">
          <label htmlFor="ar-mobile">Mobile number <span aria-hidden="true" style={{ color: 'var(--gold)' }}>*</span></label>
          <div className="field-prefixed">
            <span className="field-prefix">+91</span>
            <input
              id="ar-mobile"
              name="mobile"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              pattern="[0-9\-\s]{10,13}"
              title="Enter a valid 10-digit mobile number"
              maxLength={13}
              placeholder="98765 43210"
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="ar-program">Programme applying for <span aria-hidden="true" style={{ color: 'var(--gold)' }}>*</span></label>
          <select id="ar-program" name="program" required defaultValue="">
            <option value="" disabled>Select programme</option>
            {PROGRAMS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>

        <div className="field">
          <label htmlFor="ar-mode">Preferred test mode</label>
          <select id="ar-mode" name="testMode" defaultValue="">
            <option value="">Select (optional)</option>
            {TEST_MODE_OPTIONS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>

        {error && (
          <p role="alert" style={{ margin: '2px 0', fontSize: '0.82rem', color: '#e06666' }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn-cta-primary"
          disabled={status === 'sending'}
          aria-busy={status === 'sending'}
        >
          {status === 'sending' ? 'Registering…' : 'Register for ABSAT 2027'} <Arrow />
        </button>

        <p className="consent-notice">
          By registering you consent to ASMi Business School contacting you about
          ABSAT&nbsp;2027 and MBA admissions. Your data is handled per our{' '}
          <a href="/privacy" target="_blank" rel="noopener">Applicant Privacy Notice</a>.
        </p>
      </form>

      {ABSAT.portalLoginUrl && (
        <p className="absat-reg-login">
          Already registered?{' '}
          <a href={ABSAT.portalLoginUrl}>Log in with your ABSAT ID <Arrow size={12} /></a>
        </p>
      )}
    </div>
  );
}
