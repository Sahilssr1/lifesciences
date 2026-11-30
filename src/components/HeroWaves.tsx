import { useEffect, useRef } from 'react'

/** Hero background animation (2026-11-30): flowing silky wave sheets,
 * two slowly turning DNA helixes and a travelling signal line — drawn
 * on a single 2D canvas (no WebGL / no extra libraries).
 *
 * - Wave sheets sweep diagonally (low-left → high-right), each a filled
 *   band with a white→pale-blue gradient and a bright top-edge highlight,
 *   drawn back → front for depth.
 * - DNA helixes: two sine strands with depth-scaled nodes and rungs,
 *   rotating along their axis.
 * - Signal line: a thin blue sine with a moving dash.
 * Performance: DPR capped at 1.5, paused when off screen or the tab is
 * hidden. prefers-reduced-motion: one static frame. */

const BLUE = [0, 102, 204] as const // #0066cc — site primary

type Sheet = { base: number; slope: number; amp: number; amp2: number; k: number; k2: number; speed: number; phase: number; alpha: number }

const SHEETS: Sheet[] = [
  { base: 0.88, slope: -0.55, amp: 0.05, amp2: 0.025, k: 1.6, k2: 3.4, speed: 0.12, phase: 0.0, alpha: 0.55 },
  { base: 0.98, slope: -0.62, amp: 0.06, amp2: 0.02, k: 1.3, k2: 2.9, speed: 0.09, phase: 1.7, alpha: 0.6 },
  { base: 1.1, slope: -0.7, amp: 0.055, amp2: 0.03, k: 1.9, k2: 3.8, speed: 0.15, phase: 3.1, alpha: 0.7 },
  { base: 1.22, slope: -0.66, amp: 0.045, amp2: 0.022, k: 1.4, k2: 3.1, speed: 0.11, phase: 4.6, alpha: 0.8 },
]

function rgba(c: readonly number[], a: number) {
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`
}

function drawFrame(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.clearRect(0, 0, w, h)

  // Soft cool wash toward the top-right.
  const wash = ctx.createRadialGradient(w * 0.78, h * 0.18, 0, w * 0.78, h * 0.18, Math.max(w, h) * 0.75)
  wash.addColorStop(0, rgba(BLUE, 0.1))
  wash.addColorStop(1, rgba(BLUE, 0))
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, w, h)

  // Wave sheets, back → front.
  const step = Math.max(6, Math.round(w / 180))
  for (const s of SHEETS) {
    const edgeY = (x: number) => {
      const u = x / w
      return (
        h * (s.base + s.slope * u) +
        h * s.amp * Math.sin(u * Math.PI * s.k + s.phase + t * s.speed * 2.2) +
        h * s.amp2 * Math.sin(u * Math.PI * s.k2 - s.phase * 0.7 - t * s.speed * 3.1)
      )
    }
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w + step; x += step) ctx.lineTo(x, edgeY(x))
    ctx.lineTo(w, h)
    ctx.closePath()
    const top = h * (s.base + s.slope) - h * (s.amp + s.amp2)
    const g = ctx.createLinearGradient(0, top, 0, h)
    g.addColorStop(0, `rgba(255,255,255,${0.85 * s.alpha})`)
    g.addColorStop(0.35, rgba([214, 228, 244], 0.55 * s.alpha))
    g.addColorStop(1, rgba([170, 196, 228], 0.35 * s.alpha))
    ctx.fillStyle = g
    ctx.fill()

    // Silky highlight along the crest + a faint blue under-shadow.
    ctx.beginPath()
    for (let x = 0; x <= w + step; x += step) {
      const y = edgeY(x)
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.strokeStyle = `rgba(255,255,255,${0.9 * s.alpha})`
    ctx.lineWidth = 1.6
    ctx.stroke()
    ctx.save()
    ctx.translate(0, 6)
    ctx.strokeStyle = rgba(BLUE, 0.06 * s.alpha)
    ctx.lineWidth = 8
    ctx.stroke()
    ctx.restore()
  }

  // DNA helixes.
  const helix = (cx: number, cy: number, len: number, angle: number, radius: number, speed: number, alpha: number) => {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(angle)
    const n = 26
    const turns = 2.4
    const pts: { x: number; a: number; b: number; da: number; db: number }[] = []
    for (let i = 0; i <= n; i++) {
      const u = i / n
      const th = u * Math.PI * 2 * turns + t * speed
      pts.push({ x: (u - 0.5) * len, a: Math.sin(th) * radius, b: Math.sin(th + Math.PI) * radius, da: Math.cos(th), db: Math.cos(th + Math.PI) })
    }
    // Rungs.
    ctx.lineWidth = 1.2
    for (const p of pts) {
      ctx.strokeStyle = rgba(BLUE, 0.14 * alpha)
      ctx.beginPath()
      ctx.moveTo(p.x, p.a)
      ctx.lineTo(p.x, p.b)
      ctx.stroke()
    }
    // Strands.
    for (const key of ['a', 'b'] as const) {
      ctx.beginPath()
      pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p[key]) : ctx.moveTo(p.x, p[key])))
      ctx.strokeStyle = rgba([120, 170, 225], 0.55 * alpha)
      ctx.lineWidth = 2.2
      ctx.stroke()
    }
    // Nodes, depth-scaled (front nodes larger / brighter).
    for (const p of pts) {
      for (const [y, d] of [
        [p.a, p.da],
        [p.b, p.db],
      ] as const) {
        const depth = (d + 1) / 2
        ctx.beginPath()
        ctx.arc(p.x, y, 2 + depth * 3.2, 0, Math.PI * 2)
        ctx.fillStyle = depth > 0.5 ? `rgba(255,255,255,${0.75 * alpha})` : rgba([150, 190, 235], 0.5 * alpha)
        ctx.fill()
      }
    }
    ctx.restore()
  }
  const float = (sp: number, ph: number) => Math.sin(t * sp + ph) * h * 0.012
  // Parked in the lower corners, clear of the badge (top-left), the
  // tagline (top-right) and the centred headline.
  helix(w * 0.88, h * 0.72 + float(0.5, 0), Math.min(w * 0.24, 380), -0.6, Math.min(h * 0.045, 30), 0.55, 0.9)
  helix(w * 0.09, h * 0.74 + float(0.42, 2), Math.min(w * 0.17, 260), 0.45, Math.min(h * 0.035, 24), -0.45, 0.6)

  // Signal line with a travelling dash.
  ctx.save()
  ctx.beginPath()
  for (let x = 0; x <= w; x += step) {
    const u = x / w
    const y = h * (0.74 - 0.18 * u) + Math.sin(u * Math.PI * 5 + t * 0.8) * h * 0.012
    if (x === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.setLineDash([2, 10])
  ctx.lineDashOffset = -t * 40
  ctx.strokeStyle = rgba(BLUE, 0.35)
  ctx.lineWidth = 1.4
  ctx.stroke()
  ctx.restore()
}

export default function HeroWaves({ reduce }: { reduce: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let running = false
    const start = performance.now()

    const resize = () => {
      const r = el.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = r.width
      h = r.height
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduce || !running) drawFrame(ctx, w, h, reduce ? 0 : (performance.now() - start) / 1000)
    }

    const loop = () => {
      drawFrame(ctx, w, h, (performance.now() - start) / 1000)
      raf = requestAnimationFrame(loop)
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
