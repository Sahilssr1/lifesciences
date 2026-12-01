// Extracted VERBATIM from src/components/sections/Hero.tsx
// (2026-11-30) so the cinematic hero can import and reuse the
// protected component exactly as it exists — no recreation, no
// redesign. Any change here must be treated as a change to the
// protected component itself.

export default function IsoBadge({ size, reduce }: { size: number; reduce: boolean }) {
  return (
    <div
      className="group relative flex items-center justify-center rounded-full border-2 border-bevnavy bg-cream text-bevnavy shadow-[0_18px_40px_-18px_rgba(22,35,85,0.45)] transition-transform duration-500 ease-out hover:scale-[1.06]"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        aria-hidden
        className={`absolute inset-0 h-full w-full ${reduce ? '' : 'hero-spin group-hover:[animation-duration:6s]'}`}
      >
        <defs>
          <path id="hero-badge-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text className="fill-bevnavy" style={{ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: 15.5, letterSpacing: 3.2 }}>
          <textPath href="#hero-badge-ring">CERTIFIED TRANSLATION • ISO 17100:2015 • </textPath>
        </text>
      </svg>
      <span className="relative flex h-[52%] w-[52%] flex-col items-center justify-center rounded-full bg-bevred text-creamtext">
        <span className="display leading-none" style={{ fontSize: size * 0.12 }}>
          ISO
        </span>
        <span className="display leading-none" style={{ fontSize: size * 0.1 }}>
          17100
        </span>
      </span>
    </div>
  )
}
