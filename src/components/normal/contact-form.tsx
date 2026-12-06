'use client';

import * as React from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const FIELD =
  'w-full bg-transparent border-b border-nfg/20 py-3 text-base outline-none placeholder:text-nfg/30 focus:border-nfg';
const LABEL = 'block text-[11px] font-mono uppercase tracking-wider text-nfg/50';

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>('idle');
  const [error, setError] = React.useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        setError(res.status === 429 ? 'Too many messages. Try again in a few minutes.' : 'Check your details and try again.');
        setStatus('error');
        return;
      }
      form.reset();
      setStatus('sent');
    } catch {
      setError('Network error. Try again.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return <p className="text-lg">Thanks. I read every message and will reply soon.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <label className="block">
        <span className={LABEL}>Name</span>
        <input name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder="What should I call you?" className={FIELD} />
      </label>
      <label className="block">
        <span className={LABEL}>Email</span>
        <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="How can I contact you?" className={FIELD} />
      </label>
      <label className="block">
        <span className={LABEL}>Message</span>
        <textarea name="message" required minLength={10} maxLength={5000} rows={4} placeholder="Tell me about your project..." className={`${FIELD} resize-none`} />
      </label>
      {status === 'error' && <p role="alert" className="text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-full bg-nfg text-nbg py-4 font-medium disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : 'Send Message →'}
      </button>
    </form>
  );
}
