/** Shared Royal Bev-language primitives: concentric rings, section
 * headings (the wavy dividers were removed 2026-12-01 — straight edges). Design reference only — all copy is Somya's. */

/** Concentric rings motif used in red sections. */
export function Rings({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {[900, 700, 500, 320].map((s) => (
        <span
          key={s}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-creamtext/15"
          style={{ width: s, height: s }}
        />
      ))}
    </div>
  )
}

export function SectionHead({
  script,
  title,
  onRed = false,
  align = 'left',
  className = '',
}: {
  script?: string
  title: string
  onRed?: boolean
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      {script ? (
        <p className={`script text-[1.9rem] sm:text-[2.4rem] ${onRed ? 'text-creamtext' : 'text-bevnavy'}`}>
          {script}
        </p>
      ) : null}
      <h2
        className={`display mt-1 text-[clamp(2.6rem,7vw,5.5rem)] ${
          onRed ? 'text-creamtext' : 'text-bevnavy'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}
