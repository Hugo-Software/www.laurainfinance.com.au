'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const helpOptions = [
  'Buying my first home',
  'Buying my next home',
  'Refinancing',
  'Investment property',
  'Construction',
  'Commercial, personal or vehicle finance',
  'Something else',
];

const contactMethods = ['Phone', 'Email', 'Text message'];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [helpWith, setHelpWith] = useState(helpOptions[0]);
  const [contactMethod, setContactMethod] = useState('Phone');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [serverError, setServerError] = useState('');

  function clearError(field: string) {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError('');

    const errs: Record<string, string> = {};
    if (!firstName.trim()) errs.firstName = 'Please enter your first name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      errs.email = 'Please enter a valid email address.';
    if (phone.replace(/[^0-9]/g, '').length < 8)
      errs.phone = 'Please enter a phone number we can reach you on.';
    if (!consent) errs.consent = 'Please tick to let Laura contact you.';

    if (Object.keys(errs).length) {
      setErrors(errs);
      // Focus first invalid field
      const firstKey = Object.keys(errs)[0];
      const el = document.getElementById(`f-${firstKey}`);
      el?.focus();
      return;
    }

    setPending(true);
    try {
      const formData = new FormData();
      formData.set('firstName', firstName.trim());
      formData.set('lastName', lastName.trim());
      formData.set('email', email.trim());
      formData.set('phone', phone.trim());
      formData.set('helpWith', helpWith);
      formData.set('contactMethod', contactMethod);
      formData.set('message', message.trim());
      formData.set('consent', 'true');

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Server error');
      setSent(true);
    } catch {
      setServerError(
        `Sorry, something went wrong sending your enquiry. Please call Laura on ${site.phoneDisplay}.`
      );
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-3xl bg-ground p-10">
        <div role="status" className="flex flex-col items-start gap-[18px] py-6">
          <span
            aria-hidden
            className="flex h-16 w-16 items-center justify-center rounded-full bg-ink"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E2C08D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h3 className="m-0 font-serif text-4xl leading-[1.1]">
            Thanks, {firstName.trim() || 'there'}.
          </h3>
          <p className="m-0 max-w-[460px] text-[17px] text-[#3E4846]">
            Your enquiry is on its way to Laura. She&apos;ll be in touch within one business day,
            usually sooner. If it&apos;s urgent, call{' '}
            <a href={site.phoneHref}>{site.phoneDisplay}</a>.
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setFirstName('');
              setLastName('');
              setEmail('');
              setPhone('');
              setHelpWith(helpOptions[0]);
              setContactMethod('Phone');
              setMessage('');
              setConsent(false);
              setErrors({});
            }}
            className="min-h-[44px] cursor-pointer rounded-full border border-line-strong bg-transparent px-6 py-[13px] font-semibold text-ink"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputCls = (field: string) =>
    `w-full min-h-[48px] rounded-xl border bg-card px-4 py-3.5 font-[inherit] ${
      errors[field] ? 'border-error' : 'border-line-strong'
    }`;

  return (
    <div className="rounded-3xl bg-ground p-10">
      <form
        aria-label="Book a free chat"
        onSubmit={handleSubmit}
        className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5"
        noValidate
      >
        <div className="col-span-full">
          <div className="font-serif text-[30px] leading-[1.15]">Book a free chat</div>
          <div className="mt-1.5 text-sm text-muted">Fields marked * are required.</div>
        </div>

        {/* First name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="f-firstName" className="text-sm font-semibold">
            First name *
          </label>
          <input
            id="f-firstName"
            type="text"
            autoComplete="given-name"
            aria-required
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? 'err-firstName' : undefined}
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              clearError('firstName');
            }}
            className={inputCls('firstName')}
          />
          {errors.firstName && (
            <span id="err-firstName" role="alert" className="text-[13px] font-semibold text-error">
              {errors.firstName}
            </span>
          )}
        </div>

        {/* Last name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="f-lastName" className="text-sm font-semibold">
            Last name
          </label>
          <input
            id="f-lastName"
            type="text"
            autoComplete="family-name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={inputCls('lastName')}
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="f-email" className="text-sm font-semibold">
            Email *
          </label>
          <input
            id="f-email"
            type="email"
            autoComplete="email"
            aria-required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'err-email' : undefined}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
            }}
            className={inputCls('email')}
          />
          {errors.email && (
            <span id="err-email" role="alert" className="text-[13px] font-semibold text-error">
              {errors.email}
            </span>
          )}
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-2">
          <label htmlFor="f-phone" className="text-sm font-semibold">
            Phone *
          </label>
          <input
            id="f-phone"
            type="tel"
            autoComplete="tel"
            aria-required
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError('phone');
            }}
            className={inputCls('phone')}
          />
          {errors.phone && (
            <span id="err-phone" role="alert" className="text-[13px] font-semibold text-error">
              {errors.phone}
            </span>
          )}
        </div>

        {/* Help with */}
        <div className="col-span-full flex flex-col gap-2">
          <label htmlFor="f-helpWith" className="text-sm font-semibold">
            I&apos;m looking for help with
          </label>
          <select
            id="f-helpWith"
            value={helpWith}
            onChange={(e) => setHelpWith(e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-line-strong bg-card px-4 py-3.5 font-[inherit]"
          >
            {helpOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        {/* Contact method */}
        <div className="col-span-full">
          <div id="f-contact-label" className="mb-2 text-sm font-semibold">
            Best way to reach you
          </div>
          <div role="group" aria-labelledby="f-contact-label" className="flex flex-wrap gap-2">
            {contactMethods.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={contactMethod === m}
                onClick={() => setContactMethod(m)}
                className={`min-h-[44px] cursor-pointer rounded-full px-[18px] py-2.5 text-sm font-semibold ${
                  contactMethod === m
                    ? 'border border-ink bg-ink text-on-dark'
                    : 'border border-line-strong bg-card text-ink'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Message */}
        <div className="col-span-full flex flex-col gap-2">
          <label htmlFor="f-message" className="text-sm font-semibold">
            Tell me a little about your situation
          </label>
          <textarea
            id="f-message"
            rows={4}
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="E.g. we're hoping to buy in the next six months and have a 10% deposit saved."
            className="w-full resize-y rounded-xl border border-line-strong bg-card px-4 py-3.5 font-[inherit]"
          />
        </div>

        {/* Honeypot */}
        <div className="hidden" aria-hidden>
          <label htmlFor="f-company">Company</label>
          <input id="f-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {/* Consent */}
        <div className="col-span-full flex flex-col gap-1.5">
          <div className="flex items-start gap-3">
            <input
              id="f-consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                clearError('consent');
              }}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? 'err-consent' : undefined}
              className="mt-[1px] h-[22px] w-[22px] flex-none accent-ink"
            />
            <label htmlFor="f-consent" className="text-sm text-[#3E4846]">
              I&apos;m happy for Laura in Finance to contact me about my enquiry, and I&apos;ve read
              the{' '}
              <a href="/privacy" className="text-ink underline">
                privacy policy
              </a>
              . *
            </label>
          </div>
          {errors.consent && (
            <span
              id="err-consent"
              role="alert"
              className="pl-[34px] text-[13px] font-semibold text-error"
            >
              {errors.consent}
            </span>
          )}
        </div>

        {serverError && (
          <div className="col-span-full text-sm font-semibold text-error" role="alert">
            {serverError}
          </div>
        )}

        <div className="col-span-full flex flex-wrap items-center justify-between gap-4">
          <span className="text-[13px] text-muted">
            Your details stay private and are never shared.
          </span>
          <button
            type="submit"
            disabled={pending}
            className="min-h-[48px] cursor-pointer rounded-full border-0 bg-ink px-7 py-[15px] font-bold text-on-dark disabled:opacity-60"
          >
            {pending ? 'Sending\u2026' : 'Send enquiry'}
          </button>
        </div>
      </form>
    </div>
  );
}
