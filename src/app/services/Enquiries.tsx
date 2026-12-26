'use client';

import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowUpRight, CalendarDays, X } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/constants';
import { currencies, limits, message, services, timelines, validate, type Errors, type Field } from './catalogue';
import styles from './services.module.css';
import dynamic from 'next/dynamic';
import { useTheme } from '@/components/theme/ThemeProvider';

const Cal = dynamic(() => import('@calcom/embed-react'), {
  ssr: false,
  loading: () => <p role="status">Loading calendar…</p>,
});

type Intent = 'call' | 'quote';
const Open = createContext<(intent: Intent, service: string) => void>(() => {});

export function Actions({ service = '', compact = false }: { service?: string; compact?: boolean }) {
  const open = useContext(Open);
  return (
    <div className={compact ? 'grid justify-items-start' : 'flex flex-wrap items-center gap-x-6 gap-y-1'}>
      <button type="button" className="button-primary" onClick={() => open('quote', service)}>
        Get a quote <ArrowUpRight aria-hidden size={17} />
      </button>
      <button type="button" className="button-text" onClick={() => open('call', service)}>
        {!compact && <CalendarDays size={18} aria-hidden />} Book a free call
      </button>
    </div>
  );
}

export function Enquiries({ children, booking, enabled }: {
  children: ReactNode; booking?: string; enabled: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const busy = useRef(false);
  const [intent, setIntent] = useState<Intent>('quote');
  const [service, setService] = useState('');
  const [currency, setCurrency] = useState(currencies[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState('');
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [draft, setDraft] = useState('');
  const [calendar, setCalendar] = useState(false);
  const { theme } = useTheme();

  function open(next: Intent, id: string) {
    if (!busy.current) {
      setIntent(next);
      setCalendar(next === 'call' && Boolean(booking));
      setService(id);
      setErrors({});
      setDraft('');
      setStatus('');
      setSent(false);
    }
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
    dialog.current?.querySelector('h2')?.focus();
  }

  function field(key: Field) {
    return {
      name: key, id: 'request-' + key,
      'aria-invalid': !!errors[key],
      'aria-describedby': errors[key] ? 'error-' + key : undefined,
    };
  }

  function label(key: Field, text: string) {
    return <label htmlFor={'request-' + key}>{text}
      {errors[key] && <span id={'error-' + key} className="block text-sm font-normal">{errors[key]}</span>}
    </label>;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const { data, errors } = validate({ ...Object.fromEntries(new FormData(form)), intent });
    function invalid(errors: Errors) {
      setErrors(errors);
      setStatus('Please check the highlighted fields.');
      form.querySelector<HTMLElement>('[name="' + Object.keys(errors)[0] + '"]')?.focus();
    }
    if (Object.keys(errors).length) return invalid(errors);
    setErrors({});
    const subject = intent === 'call' ? 'Discovery call request' : 'Project quote request';
    const mail = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message(data));
    if (!enabled) {
      setDraft(mail);
      setStatus('Your draft is ready. Open your email app and send it to complete your request.');
      return;
    }
    busy.current = true;
    setPending(true);
    setStatus('Sending your request…');
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      // A firewall can return a non-JSON rate-limit response.
      if (response.status === 429) {
        setStatus('Please wait a minute and try again or send your request by email.');
        setDraft(mail);
        return;
      }
      const result = await response.json();
      if (result.errors) return invalid(result.errors);
      if (!response.ok || result.accepted !== true) throw Error();
      setSent(true);
      setStatus('Request accepted. I’ll reply by email to discuss the details.');
      form.reset();
      setCurrency(currencies[0]);
    } catch {
      setStatus('I couldn’t confirm your request. Try again or send it by email.');
      setDraft(mail);
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  const call = intent === 'call';
  return (
    <Open.Provider value={open}>
      {children}
      <dialog ref={dialog} className={styles.dialog} data-calendar={calendar}
        onClose={() => setCalendar(false)} aria-labelledby="enquiry-title">
        <div className="flex items-start justify-between gap-3">
          <h2 id="enquiry-title" tabIndex={-1} className="subheading">
            {call ? 'Free 15-minute discovery call' : 'Get a quote'}
          </h2>
          <button className="icon-button shrink-0" onClick={() => dialog.current?.close()} aria-label="Close"><X size={18} /></button>
        </div>
        {calendar && booking ? (
          <>
            <div className="flex flex-wrap items-center gap-x-5 text-sm">
              <a className="button-text" target="_blank" rel="noopener noreferrer" href={booking}>
                Open Cal.com <ArrowUpRight size={16} aria-hidden />
              </a>
              <button className="button-text" onClick={() => {
                setCalendar(false);
                dialog.current?.querySelector('h2')?.focus();
              }}>Request a call by email</button>
            </div>
            <div className={styles.calendar}>
              <Cal namespace="discovery" calLink={new URL(booking).pathname.slice(1).replace(/\/$/, '')}
                config={{ layout: 'month_view', theme }}
                style={{ width: '100%', height: '100%', overflow: 'auto' }} />
            </div>
          </>
        ) : call && !sent && <p className="my-4">Request a time by email. I’ll confirm a slot with you before the call.</p>}
        <form noValidate onSubmit={submit} hidden={calendar || sent} onChange={() => { setDraft(''); setStatus(''); }}>
          <fieldset disabled={pending} className="grid gap-4 my-5 sm:grid-cols-2">
            <div>{label('name', 'Name')}<input {...field('name')} autoComplete="name" required maxLength={limits.name} /></div>
            <div>{label('email', 'Email')}<input {...field('email')} type="email" autoComplete="email" required maxLength={limits.email} /></div>
            <div className="sm:col-span-2">{label('website', 'Business website (optional)')}
              <input {...field('website')} type="url" maxLength={limits.website} placeholder="https://example.com" />
            </div>
            <div className="sm:col-span-2">{label('service', 'Required service')}
              <select {...field('service')} required value={service} onChange={e => setService(e.target.value)}>
                <option value="">Select a service</option>
                {services.map(s => <option value={s.id} key={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">{label('description', 'Project description')}
              <textarea {...field('description')} required rows={4} maxLength={limits.description}
                placeholder={call ? 'Describe the project and suggest a time with your time zone.' : 'What would you like to build or improve?'} />
            </div>
            <div>{label('currency', 'Estimated budget')}
              <select {...field('currency')} value={currency} required onChange={e => setCurrency(e.target.value)}>
                {currencies.map(c => <option key={c}>{c}</option>)}
              </select>
              {currency !== currencies[0] && <div className="mt-3">{label('amount', 'Amount in ' + currency)}
                <input {...field('amount')} required inputMode="numeric" maxLength={limits.amount} />
              </div>}
            </div>
            <div>{label('timeline', 'Expected timeline')}
              <select {...field('timeline')} required><option value="">Select timeline</option>
                {timelines.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <input hidden name="companyFax" tabIndex={-1} autoComplete="off" />
          </fieldset>
          <p className="text-sm text-[var(--muted)]">I’ll use your details to review the project and reply to you.
            {!enabled && ' This form prepares an email for you to send.'}</p>
          <button className="button-primary mt-4" disabled={pending}>
            {pending ? 'Sending…' : enabled ? 'Send request' : 'Prepare email'}
          </button>
        </form>
        <p role="status" className="mt-3">{status}</p>
        {draft && <a className="button-text" href={draft}>Open email app <ArrowUpRight size={16} aria-hidden /></a>}
        {!calendar && <p className="mt-3 text-sm break-all"><a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>}
      </dialog>
    </Open.Provider>
  );
}
