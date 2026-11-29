/** Somya logo — the red ST monogram uploaded 2026-11-29
 * (public/logo.png, 676×369 PNG, transparent background — corners
 * are alpha 0, so it must NEVER sit on a black background or inside
 * a white chip/card; it goes directly on cream). The monogram alone
 * carries no company name, so it is always paired with a text
 * wordmark "SOMYA / LIFE SCIENCES" (Anton) beside it, navy on cream
 * or cream on red. On red backgrounds the red monogram would be
 * invisible — there the CREAM variant is used instead
 * (public/logo-cream.png, generated 2026-11-29 by recolouring the
 * red pixels of logo.png to cream #f5f2e9 with PIL, alpha kept):
 * cream monogram directly on red, NO disc, NO chip, NO circle,
 * NO background shape of any kind. The original red logo pixels
 * are untouched everywhere else.
 * The old logo's embedded "ISO 17100:2015 Certified Company" text
 * is gone with the old file; no ISO number is added to the logo. */
export default function Logo({
  variant = 'navy',
  imgClassName = 'h-10 w-auto sm:h-12',
  wordmarkClassName = 'text-[1.05rem] leading-none sm:text-xl',
  onRed = false,
}: {
  variant?: 'navy' | 'cream'
  imgClassName?: string
  wordmarkClassName?: string
  /** Red background: use the cream monogram file directly — NO
      disc, NO circle, NO chip, NO background shape. */
  onRed?: boolean
}) {
  const wordColor = variant === 'cream' ? 'text-creamtext' : 'text-bevnavy'
  return (
    <span className="flex items-center gap-3">
      {onRed ? (
        <img
          src="/logo-cream.png"
          alt="Somya Translators Pvt. Ltd. logo"
          className={imgClassName}
        />
      ) : (
        <img
          src="/logo.png"
          alt="Somya Translators Pvt. Ltd. logo"
          className={imgClassName}
        />
      )}
      <span className={`display flex flex-col ${wordColor}`}>
        <span className={wordmarkClassName}>Somya</span>
        <span className="mt-1 text-[0.6rem] font-bold tracking-[0.32em]">Life Sciences</span>
      </span>
    </span>
  )
}
