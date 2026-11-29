import { CheckCircle2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'

/**
 * Simulated submission only — no email is sent (standing instruction:
 * "Don't mail anything"). Shows a success state in the page.
 */
export default function QuoteForm({ onRed = false }: { onRed?: boolean }) {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  const panel = onRed
    ? 'border-2 border-creamtext/30 bg-bevreddeep/40 text-creamtext'
    : 'border-2 border-bevnavy/15 bg-white/50 text-bevnavy'
  const input = onRed
    ? 'w-full border-2 border-creamtext/30 bg-creamtext px-4 py-3 text-[15px] text-bevnavy placeholder:text-bevnavy/50 focus:border-bevnavy focus:outline-none'
    : 'w-full border-2 border-bevnavy/20 bg-white px-4 py-3 text-[15px] text-bevnavy placeholder:text-bevnavy/50 focus:border-bevred focus:outline-none'

  if (sent) {
    return (
      <div className={`${panel} p-8 text-center`} role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-bevred" aria-hidden />
        <h3 className="mt-4 font-display text-2xl uppercase tracking-wide">
          Thank you{name ? `, ${name}` : ''}.
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed opacity-85">
          Your request has been noted. For a real quote, please email{' '}
          <a href="mailto:info@somyatrans.com" className="font-bold text-bevred underline-offset-4 hover:underline">
            info@somyatrans.com
          </a>{' '}
          or call +91-11-22486881 — Somya aims to reply within 3 hours. This form does not
          send email by itself.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className={`${panel} p-6 shadow-[0_24px_60px_-30px_rgba(22,35,85,0.4)] sm:p-8`}>
      <h3 className="font-display text-xl uppercase tracking-wide">Request a free quote</h3>
      <p className="mt-1.5 text-sm opacity-75">We will get back to you within 3 hours.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">Your name *</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={input} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">Work email *</span>
          <input required type="email" placeholder="you@company.com" className={input} autoComplete="email" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">Organization</span>
          <input placeholder="Company / institution" className={input} autoComplete="organization" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">Service needed *</span>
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
          <span className="mb-1.5 block text-sm font-bold">Languages &amp; document details *</span>
          <textarea
            required
            rows={4}
            placeholder="e.g. English to Spanish — Informed Consent Form, ~20 pages, needed by…"
            className={`${input} resize-y`}
          />
        </label>
      </div>
      <button type="submit" className="btn btn-navy mt-6 w-full sm:w-auto">
        Send quote request <Send className="h-4 w-4" aria-hidden />
      </button>
      <p className="mt-3 text-xs leading-relaxed opacity-70">
        This form shows a confirmation on this page only — it does not send an email. To reach
        Somya directly, email info@somyatrans.com.
      </p>
    </form>
  )
}
