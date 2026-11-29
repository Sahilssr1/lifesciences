import { CheckCircle2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'

/**
 * Simulated submission only — no email is sent (standing instruction:
 * "Don't mail anything"). Shows a success state in the page.
 */
export default function QuoteForm() {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-teal/40 bg-teal/10 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-teal" aria-hidden />
        <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">
          Thank you{name ? `, ${name}` : ''}.
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-muted">
          Your request has been noted. For a real quote, please email{' '}
          <a href="mailto:info@somyatrans.com" className="font-semibold text-blue">
            info@somyatrans.com
          </a>{' '}
          or call +91-11-22486881 — Somya aims to reply within 3 hours. This form does not
          send email by itself.
        </p>
      </div>
    )
  }

  const input =
    'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-teal focus:outline-none'

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(16,36,58,0.35)] sm:p-8">
      <h3 className="font-display text-xl font-extrabold text-ink">Request a free quote</h3>
      <p className="mt-1.5 text-sm text-muted">We will get back to you within 3 hours.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Your name *</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={input} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Work email *</span>
          <input required type="email" placeholder="you@company.com" className={input} autoComplete="email" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Organization</span>
          <input placeholder="Company / institution" className={input} autoComplete="organization" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Service needed *</span>
          <select required defaultValue="" className={input}>
            <option value="" disabled>
              Select a service
            </option>
            <option>Translation</option>
            <option>Clinical trial translation</option>
            <option>Interpretation</option>
            <option>Audio &amp; Video Localization</option>
            <option>Editing &amp; Proofreading</option>
            <option>Subtitling</option>
            <option>DTP — Desktop Publishing</option>
            <option>Web Designing and Localization</option>
            <option>SEO Services</option>
            <option>Other / Content Writing</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-ink">Languages &amp; document details *</span>
          <textarea
            required
            rows={4}
            placeholder="e.g. English to Spanish — Informed Consent Form, ~20 pages, needed by…"
            className={`${input} resize-y`}
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-display text-[15px] font-bold text-white transition hover:bg-blue sm:w-auto"
      >
        Send quote request <Send className="h-4 w-4" aria-hidden />
      </button>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        This form shows a confirmation on this page only — it does not send an email. To reach
        Somya directly, email info@somyatrans.com.
      </p>
    </form>
  )
}
