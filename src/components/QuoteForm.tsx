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
      <div className="rounded-2xl border border-tealdeep/40 bg-tealdeep/10 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-pinedeep dark:text-teallight" aria-hidden />
        <h3 className="mt-4 font-display text-2xl font-extrabold text-ink dark:text-minttext">
          Thank you{name ? `, ${name}` : ''}.
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-slate-600 dark:text-sage">
          Your request has been noted. For a real quote, please email{' '}
          <a href="mailto:info@somyatrans.com" className="font-semibold text-pinedeep dark:text-teallight">
            info@somyatrans.com
          </a>{' '}
          or call +91-11-22486881 — Somya aims to reply within 3 hours. This form does not
          send email by itself.
        </p>
      </div>
    )
  }

  const input =
    'w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-pinecard px-4 py-3 text-[15px] text-ink dark:text-minttext placeholder:text-slate-500/70 focus:border-tealdeep focus:outline-none'

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-pinecard p-6 shadow-[0_24px_60px_-30px_rgba(16,36,58,0.35)] sm:p-8">
      <h3 className="font-display text-xl font-extrabold text-ink dark:text-minttext">Request a free quote</h3>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-sage">We will get back to you within 3 hours.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink dark:text-minttext">Your name *</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={input} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink dark:text-minttext">Work email *</span>
          <input required type="email" placeholder="you@company.com" className={input} autoComplete="email" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink dark:text-minttext">Organization</span>
          <input placeholder="Company / institution" className={input} autoComplete="organization" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink dark:text-minttext">Service needed *</span>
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
          <span className="mb-1.5 block text-sm font-semibold text-ink dark:text-minttext">Languages &amp; document details *</span>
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
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-pine dark:bg-pinedark px-7 py-3.5 font-display text-[15px] font-bold text-white transition hover:bg-pinedeep sm:w-auto"
      >
        Send quote request <Send className="h-4 w-4" aria-hidden />
      </button>
      <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-sage">
        This form shows a confirmation on this page only — it does not send an email. To reach
        Somya directly, email info@somyatrans.com.
      </p>
    </form>
  )
}
