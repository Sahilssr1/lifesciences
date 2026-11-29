/** Shared Royal Bev-language primitives: wavy dividers, concentric
 * rings, section headings. Design reference only — all copy is Somya's. */

export function WaveDivider({
  from = '#e9e7dc',
  to = '#bb2a40',
  flip = false,
}: {
  from?: string
  to?: string
  flip?: boolean
}) {
  return (
    <div aria-hidden className="block w-full leading-[0]" style={{ background: from }}>
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={`block h-[48px] w-full sm:h-[72px] ${flip ? 'rotate-180' : ''}`}
      >
        <path
          d="M0,48 C180,90 360,0 560,28 C760,56 900,6 1080,32 C1260,58 1360,18 1440,40 L1440,90 L0,90 Z"
          fill={to}
        />
      </svg>
    </div>
  )
}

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
        className={`display distress mt-1 text-[clamp(2.6rem,7vw,5.5rem)] ${
          onRed ? 'text-creamtext' : 'text-bevnavy'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}
