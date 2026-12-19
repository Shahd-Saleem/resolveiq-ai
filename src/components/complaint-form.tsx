'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { complaintSchema, ticketIdSchema, type Complaint } from '@/lib/validation/complaint';
import { complaintTranslations } from '@/lib/complaint-translations';
import type { Locale } from '@/lib/translations';

type Values = Omit<Complaint, 'previous_contact_attempts'> & { previous_contact_attempts: string };
type Field = keyof Values;
const initial: Values = { customer_name: '', customer_email: '', order_id: '', complaint_subject: '', complaint_description: '', previous_contact_attempts: '0' };

export function ComplaintForm({ locale }: { locale: Locale }) {
  const t = complaintTranslations[locale];
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<'validationError' | 'unavailable' | 'storageError' | 'unknown' | null>(null);
  const [ticket, setTicket] = useState('');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const inFlight = useRef(false);

  const fields = [
    { key: 'customer_name', label: t.name, placeholder: t.namePlaceholder, error: t.nameError, max: 100, autoComplete: 'name' },
    { key: 'customer_email', label: t.email, placeholder: t.emailPlaceholder, error: t.emailError, max: 254, autoComplete: 'email', type: 'email' },
    { key: 'order_id', label: t.order, placeholder: t.orderPlaceholder, error: t.orderError, max: 30 },
    { key: 'complaint_subject', label: t.subject, placeholder: t.subjectPlaceholder, error: t.subjectError, max: 150 },
    { key: 'complaint_description', label: t.description, placeholder: t.descriptionPlaceholder, error: t.descriptionError, max: 5000 },
    { key: 'previous_contact_attempts', label: t.attempts, placeholder: '0', error: t.attemptsError, max: 2, type: 'number' },
  ] as const;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const attempts = /^\d{1,2}$/.test(values.previous_contact_attempts) ? Number(values.previous_contact_attempts) : NaN;
    const parsed = complaintSchema.safeParse({ ...values, previous_contact_attempts: attempts });
    if (!parsed.success) {
      const next: Partial<Record<Field, boolean>> = {};
      for (const issue of parsed.error.issues) if (typeof issue.path[0] === 'string') next[issue.path[0] as Field] = true;
      setErrors(next); setError(null); return;
    }
    setErrors({}); setError(null); setPending(true); inFlight.current = true;
    try {
      const response = await fetch('/api/customer/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data) });
      const result: unknown = await response.json();
      if (response.status === 201 && typeof result === 'object' && result !== null && 'success' in result && result.success === true && 'ticket_id' in result) {
        const id = ticketIdSchema.safeParse(result.ticket_id);
        if (id.success) { setTicket(id.data); return; }
      }
      if (typeof result === 'object' && result !== null && 'code' in result) {
        if (result.code === 'VALIDATION_ERROR') { setError('validationError'); return; }
        if (result.code === 'UNAVAILABLE') { setError('unavailable'); return; }
        if (result.code === 'STORAGE_ERROR') { setError('storageError'); return; }
      }
      setError('unknown');
    } catch { setError('unknown'); }
    finally { setPending(false); inFlight.current = false; }
  }

  async function copyTicket() {
    try { await navigator.clipboard.writeText(ticket); setCopyState('copied'); } catch { setCopyState('error'); }
  }

  if (ticket) return <section className="complaint-success" role="status"><h2>{t.success}</h2><p>{t.ticketLabel}</p><strong className="ticket-id" dir="ltr">{ticket}</strong><div className="success-actions"><button type="button" className="button-secondary" onClick={copyTicket}>{copyState === 'copied' ? t.copied : t.copy}</button><Link href="/customer" className="text-link">{t.returnCustomer}</Link></div>{copyState === 'error' && <p>{t.copyError}</p>}</section>;

  return <form className="complaint-form" onSubmit={submit} noValidate>
    {fields.map(field => {
      const key = field.key;
      const common = { id: key, name: key, value: values[key], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setValues(current => ({ ...current, [key]: e.target.value })); setErrors(current => ({ ...current, [key]: false })); }, 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${key}-error` : undefined, placeholder: field.placeholder, required: true };
      return <div className="form-field" key={key}><label htmlFor={key}>{field.label}</label>{key === 'complaint_description' ? <textarea {...common} maxLength={field.max} rows={5} /> : <input {...common} type={'type' in field ? field.type : 'text'} maxLength={field.max} autoComplete={'autoComplete' in field ? field.autoComplete : undefined} {...(key === 'previous_contact_attempts' ? { min: 0, max: 99, step: 1, inputMode: 'numeric' as const } : {})} />}{errors[key] && <p className="field-error" id={`${key}-error`}>{field.error}</p>}</div>;
    })}
    {error && <p className="form-error" role="alert">{t[error]}</p>}
    <button className="button-primary submit-button" type="submit" disabled={pending}>{pending ? t.submitting : t.submit}</button>
    <span className="sr-only" role="status">{pending ? t.submitting : ''}</span>
  </form>;
}
