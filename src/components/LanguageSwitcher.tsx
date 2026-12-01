import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Languages, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

/** Header language switcher (the circled "EN" badge, now functional).
 *
 * Machine translation via the Google Website Translator. Google's script
 * is loaded ONLY when a visitor picks a language (or already picked one
 * on an earlier visit — remembered in Google's own `googtrans` cookie),
 * so English visitors download nothing extra. Google's banner, tooltip
 * and highlight UI are hidden in index.css; our own dropdown drives the
 * hidden Google <select>. The panel says plainly that it is machine
 * translation by Google.
 *
 * A search box at the top of the dropdown filters by English name,
 * native name or code (focused on open; Enter picks the first match).
 *
 * The switcher itself, the logo and the giant hero type are marked
 * `notranslate` so language names and the brand stay as written. */

type Lang = { code: string; label: string; native: string }

export const LANGUAGES: Lang[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'ur', label: 'Urdu', native: 'اردو' },
  { code: 'es', label: 'Spanish', native: 'Español' },
  { code: 'fr', label: 'French', native: 'Français' },
  { code: 'de', label: 'German', native: 'Deutsch' },
  { code: 'it', label: 'Italian', native: 'Italiano' },
  { code: 'pt', label: 'Portuguese', native: 'Português' },
  { code: 'nl', label: 'Dutch', native: 'Nederlands' },
  { code: 'pl', label: 'Polish', native: 'Polski' },
  { code: 'ru', label: 'Russian', native: 'Русский' },
  { code: 'tr', label: 'Turkish', native: 'Türkçe' },
  { code: 'ar', label: 'Arabic', native: 'العربية' },
  { code: 'zh-CN', label: 'Chinese (Simplified)', native: '简体中文' },
  { code: 'ja', label: 'Japanese', native: '日本語' },
  { code: 'ko', label: 'Korean', native: '한국어' },
  { code: 'id', label: 'Indonesian', native: 'Bahasa Indonesia' },
  { code: 'th', label: 'Thai', native: 'ไทย' },
  { code: 'vi', label: 'Vietnamese', native: 'Tiếng Việt' },
]

const SCRIPT_ID = 'google-translate-script'
const HOLDER_ID = 'google_translate_element'

declare global {
  interface Window {
    __somyaGtInit?: () => void
    google?: {
      translate?: {
        TranslateElement: new (opts: Record<string, unknown>, id: string) => unknown
      }
    }
  }
}

function readLang(): string {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/;]+\/([^;]+)/)
  const code = m ? decodeURIComponent(m[1]) : 'en'
  return LANGUAGES.some((l) => l.code === code) ? code : 'en'
}

/** Google reads `googtrans` on the host and on the parent domain;
 * set/clear it on both so a choice sticks and "English" really resets. */
function writeCookie(code: string) {
  const host = location.hostname
  const parts = host.split('.')
  const domains = ['', `; domain=${host}`]
  if (parts.length > 2) domains.push(`; domain=.${parts.slice(-2).join('.')}`)
  const clear = code === 'en'
  for (const d of domains) {
    document.cookie = clear
      ? `googtrans=; path=/${d}; expires=Thu, 01 Jan 1970 00:00:00 GMT`
      : `googtrans=/en/${code}; path=/${d}`
  }
}

/** Google Translate rewrites text nodes React owns; React then throws
 * "removeChild/insertBefore: not a child of this node" on re-render
 * (facebook/react#11538). Make those two calls tolerant — installed
 * once, only when translation is actually used. */
let guarded = false
function guardReactDom() {
  if (guarded) return
  guarded = true
  const remove = Node.prototype.removeChild
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child
    return remove.call(this, child) as T
  }
  const insert = Node.prototype.insertBefore
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return insert.call(this, node, null) as T
    return insert.call(this, node, ref) as T
  }
}

function loadGoogle() {
  guardReactDom()
  if (document.getElementById(SCRIPT_ID)) return
  window.__somyaGtInit = () => {
    const TE = window.google?.translate?.TranslateElement
    if (!TE) return
    new TE(
      {
        pageLanguage: 'en',
        autoDisplay: false,
        includedLanguages: LANGUAGES.filter((l) => l.code !== 'en')
          .map((l) => l.code)
          .join(','),
      },
      HOLDER_ID,
    )
  }
  const s = document.createElement('script')
  s.id = SCRIPT_ID
  s.async = true
  s.src = 'https://translate.google.com/translate_a/element.js?cb=__somyaGtInit'
  document.body.appendChild(s)
}

/** Drive Google's hidden <select>; it may take a moment to appear after
 * the script loads, so poll briefly. */
function applyViaCombo(code: string, tries = 40) {
  const combo = document.querySelector<HTMLSelectElement>('select.goog-te-combo')
  if (combo) {
    combo.value = code
    combo.dispatchEvent(new Event('change'))
    return
  }
  if (tries > 0) window.setTimeout(() => applyViaCombo(code, tries - 1), 150)
}

/** `light`: cream badge for headers sitting on a blue band. */
export default function LanguageSwitcher({ light = false }: { light?: boolean }) {
  const [lang, setLang] = useState('en')
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const reduce = useReducedMotion()
  const wrap = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return LANGUAGES
    return LANGUAGES.filter(
      (l) => l.label.toLowerCase().includes(q) || l.native.toLowerCase().includes(q) || l.code.toLowerCase().startsWith(q),
    )
  }, [query])

  // Fresh search each time the panel opens; focus the box (desktop
  // only — on touch it would pop the keyboard over the list).
  useEffect(() => {
    if (!open) return
    setQuery('')
    if (window.matchMedia('(pointer: fine)').matches) {
      const t = window.setTimeout(() => searchRef.current?.focus(), 60)
      return () => window.clearTimeout(t)
    }
  }, [open])

  // Returning visitor who chose a language before: translate again.
  useEffect(() => {
    const saved = readLang()
    setLang(saved)
    if (saved !== 'en') loadGoogle()
  }, [])

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const choose = (code: string) => {
    setOpen(false)
    if (code === lang) return
    writeCookie(code)
    if (code === 'en') {
      // Google's own "restore original" is unreliable — a clean reload
      // with the cookie cleared always gives the untouched English page.
      location.reload()
      return
    }
    setLang(code)
    loadGoogle()
    applyViaCombo(code)
  }

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]
  const badge = current.code.slice(0, 2).toUpperCase()

  return (
    <div ref={wrap} className="notranslate relative" translate="no">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}. Change language`}
        title="Change language"
        className={`flex h-11 w-11 items-center justify-center rounded-full border-2 font-display text-sm tracking-wide transition-colors duration-300 ${
          open
            ? 'border-bevred bg-bevred text-creamtext'
            : light
              ? 'border-creamtext text-creamtext hover:bg-creamtext hover:text-bevred'
              : 'border-bevnavy text-bevnavy hover:border-bevred hover:bg-bevred hover:text-creamtext'
        }`}
      >
        {badge}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-full z-[80] mt-3 w-[min(86vw,290px)] origin-top-right border-2 border-bevnavy bg-cream shadow-[0_24px_50px_-20px_rgba(22,35,85,0.55)]"
          >
            <div className="flex items-center gap-2 border-b-2 border-bevnavy/15 px-4 py-3 text-bevnavy">
              <Languages className="h-4 w-4 text-bevred" aria-hidden />
              <span className="font-display text-sm uppercase tracking-[0.12em]">Choose language</span>
            </div>
            <div className="border-b-2 border-bevnavy/15 p-3">
              <label className="flex items-center gap-2 border-2 border-bevnavy bg-creamtext px-3 py-2 focus-within:border-bevred">
                <Search className="h-4 w-4 shrink-0 text-bevnavy/60" aria-hidden />
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && matches[0]) {
                      e.preventDefault()
                      choose(matches[0].code)
                    }
                  }}
                  placeholder="Search languages…"
                  aria-label="Search languages"
                  aria-controls="lang-listbox"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full min-w-0 bg-transparent text-[14px] font-semibold text-bevnavy outline-none placeholder:text-bevnavy/45 [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      searchRef.current?.focus()
                    }}
                    aria-label="Clear search"
                    className="shrink-0 text-bevnavy/60 hover:text-bevred"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                )}
              </label>
            </div>
            <ul id="lang-listbox" role="listbox" aria-label="Languages" className="max-h-[min(52vh,360px)] overflow-y-auto py-1" data-lenis-prevent>
              {matches.length === 0 && (
                <li className="px-4 py-6 text-center text-[13px] font-semibold text-bevnavy/60">
                  No language matches “{query.trim()}”.
                </li>
              )}
              {matches.map((l) => {
                const active = l.code === lang
                return (
                  <li key={l.code} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onClick={() => choose(l.code)}
                      lang={l.code}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                        active ? 'bg-bevnavy text-creamtext' : 'text-bevnavy hover:bg-bevred/10'
                      }`}
                    >
                      <span className="flex flex-col">
                        <span className="text-[15px] font-bold leading-tight">{l.native}</span>
                        {l.native !== l.label && (
                          <span className={`text-[12px] ${active ? 'text-creamtext/70' : 'text-bevnavy/60'}`}>{l.label}</span>
                        )}
                      </span>
                      {active && <Check className="h-4 w-4 shrink-0" aria-hidden />}
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className="border-t-2 border-bevnavy/15 px-4 py-2.5 text-[11px] leading-snug text-bevnavy/65">
              Automatic machine translation by Google. For certified translation, talk to our team.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mount point for Google's (hidden) widget. */}
      <div id={HOLDER_ID} className="hidden" aria-hidden />
    </div>
  )
}
