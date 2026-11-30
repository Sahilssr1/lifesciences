import { useEffect, useRef } from 'react'

/** Hero background — LIGHT FLUTED GLASS (2026-11-30, inspired by Jitter's
 * "Fluted Glass Background", rebuilt in code in a pale palette so the
 * blue SOMYA / LIFE SCIENCES type stays crisp).
 *
 * How it works (one 2D canvas, no libraries):
 * 1. A low-res off-screen "light field": soft radial blobs of pale blue,
 *    sky, mint and white that drift slowly.
 * 2. Refraction through vertical ribs: each rib draws a horizontally
 *    COMPRESSED slice of the field around it (a reeded-glass lens), with
 *    a slow per-rib sway — this is what makes the light streak in ribs.
 * 3. Rib shading pattern on top: soft shadow at each rib edge, a bright
 *    vertical highlight just off-centre — reads as cylindrical glass.
 * 4. A cream wash at the top and bottom keeps it light and blends into
 *    the page.
 * Performance: field at 1/5 resolution, DPR capped 1.5, ~30fps, paused
 * off screen / hidden tab; prefers-reduced-motion → one still frame. */

type Blob = { x: number; y: number; r: number; color: string; ax: number; ay: number; sx: number; sy: number; ph: number }

const BLOBS: Blob[] = [
  { x: 0.18, y: 0.35, r: 0.55, color: '170,205,245', ax: 0.14, ay: 0.1, sx: 0.11, sy: 0.08, ph: 0 },
  { x: 0.55, y: 0.25, r: 0.5, color: '120,175,240', ax: 0.18, ay: 0.12, sx: 0.08, sy: 0.1, ph: 1.6 },
  { x: 0.82, y: 0.6, r: 0.55, color: '190,238,225', ax: 0.12, ay: 0.14, sx: 0.09, sy: 0.07, ph: 3.1 },
  { x: 0.4, y: 0.75, r: 0.45, color: '150,195,245', ax: 0.16, ay: 0.08, sx: 0.07, sy: 0.12, ph: 4.4 },
  { x: 0.7, y: 0.15, r: 0.35, color: '255,255,255', ax: 0.2, ay: 0.1, sx: 0.12, sy: 0.09, ph: 2.2 },
  { x: 0.28, y: 0.6, r: 0.3, color: '255,255,255', ax: 0.15, ay: 0.12, sx: 0.1, sy: 0.11, ph: 5.3 },
]

function drawField(fctx: CanvasRenderingContext2D, fw: number, fh: number, t: number) {
  fctx.globalCompositeOperation = 'source-over'
  fctx.fillStyle = '#eef3f8'
  fctx.fillRect(0, 0, fw, fh)
  const m = Math.max(fw, fh)
  for (const b of BLOBS) {
    const x = (b.x + Math.sin(t * b.sx + b.ph) * b.ax) * fw
    const y = (b.y + Math.cos(t * b.sy + b.ph * 0.7) * b.ay) * fh
    const r = b.r * m
    const g = fctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(${b.color},0.95)`)
    g.addColorStop(0.55, `rgba(${b.color},0.35)`)
    g.addColorStop(1, `rgba(${b.color},0)`)
    fctx.fillStyle = g
    fctx.fillRect(0, 0, fw, fh)
  }
}

/** One rib's shading, tiled horizontally as a pattern. */
function makeRibPattern(ctx: CanvasRenderingContext2D, ribW: number) {
  const c = document.createElement('canvas')
  c.width = Math.max(2, Math.round(ribW))
  c.height = 2
  const p = c.getContext('2d')!
  const g = p.createLinearGradient(0, 0, c.width, 0)
  g.addColorStop(0, 'rgba(20,60,120,0.10)')
  g.addColorStop(0.12, 'rgba(20,60,120,0.02)')
  g.addColorStop(0.34, 'rgba(255,255,255,0.0)')
  g.addColorStop(0.42, 'rgba(255,255,255,0.55)')
  g.addColorStop(0.5, 'rgba(255,255,255,0.12)')
  g.addColorStop(0.82, 'rgba(255,255,255,0)')
  g.addColorStop(0.94, 'rgba(20,60,120,0.06)')
  g.addColorStop(1, 'rgba(20,60,120,0.14)')
  p.fillStyle = g
  p.fillRect(0, 0, c.width, c.height)
  return ctx.createPattern(c, 'repeat')
}

export default function HeroFlutedGlass({ reduce }: { reduce: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    const field = document.createElement('canvas')
    const fctx = field.getContext('2d')
    if (!fctx) return

    let w = 0
    let h = 0
    let ribW = 40
    let pattern: CanvasPattern | null = null
    let raf = 0
    let last = 0
    let visible = true
    let running = false
    const start = performance.now()

    const render = (t: number) => {
      drawField(fctx, field.width, field.height, t)
      const sx = field.width / w
      const ribs = Math.ceil(w / ribW) + 1
      for (let i = 0; i < ribs; i++) {
        const x0 = i * ribW
        // Lens: show a slice ~1.9× wider than the rib, centred near it,
        // with a slow sway that varies rib to rib.
        const span = ribW * 1.9
        const sway = Math.sin(t * 0.35 + i * 0.55) * ribW * 0.6 + Math.sin(t * 0.17 + i * 1.3) * ribW * 0.35
        const srcX = (x0 + ribW / 2 - span / 2 + sway) * sx
        ctx.drawImage(field, Math.max(0, srcX), 0, span * sx, field.height, x0, 0, ribW + 0.6, h)
      }
      if (pattern) {
        ctx.fillStyle = pattern
        ctx.fillRect(0, 0, w, h)
      }
      // Keep it light: cream wash top & bottom, soft centre lift.
      const v = ctx.createLinearGradient(0, 0, 0, h)
      v.addColorStop(0, 'rgba(233,231,220,0.55)')
      v.addColorStop(0.22, 'rgba(233,231,220,0.12)')
      v.addColorStop(0.7, 'rgba(233,231,220,0.1)')
      v.addColorStop(1, 'rgba(233,231,220,0.85)')
      ctx.fillStyle = v
      ctx.fillRect(0, 0, w, h)
    }

    const resize = () => {
      const r = el.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = r.width
      h = r.height
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      field.width = Math.max(2, Math.round(w / 5))
      field.height = Math.max(2, Math.round(h / 5))
      ribW = w < 640 ? 26 : w < 1100 ? 34 : 42
      pattern = makeRibPattern(ctx, ribW)
      ctx.imageSmoothingEnabled = true
      render(reduce ? 0 : (performance.now() - start) / 1000)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < 33) return // ~30fps is plenty for slow light
      last = now
      render((now - start) / 1000)
    }
    const play = () => {
      if (reduce || running || !visible || document.hidden) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) play()
      else pause()
    })
    io.observe(el)
    const onVis = () => (document.hidden ? pause() : play())
    document.addEventListener('visibilitychange', onVis)
    play()

    return () => {
      pause()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduce])

  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
}
