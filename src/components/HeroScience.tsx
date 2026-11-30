import { useEffect, useRef } from 'react'

/** Scientific layer for the hero (2026-11-30) — one 2D canvas, real 3D
 * maths projected with perspective (no WebGL / no extra libraries):
 *  - DNA double helix rotating about its long axis, depth-sorted nodes
 *    and base-pair rungs (blue + teal strands);
 *  - two ball-and-stick molecules tumbling in 3D with glassy atoms;
 *  - microscopic cell particles drifting, joined by molecular
 *    connection lines when near each other.
 * The GSAP timeline in Hero.tsx drives `state` (intro / reveal / scroll
 * progress); this component only READS it each frame — no React
 * re-renders. Paused off screen / hidden tab; reduced motion → a single
 * fully-revealed still frame. */

export type ScienceState = {
  /** 0 → 1 particles fade in (opening step 2). */
  intro: number
  /** 0 → 1 DNA + molecules build in (opening step 5). */
  reveal: number
  /** 0 → 1 scroll progress through the hero (parallax). */
  progress: number
}

const BLUE: [number, number, number] = [8, 102, 198] // #0866C6
const TEAL: [number, number, number] = [22, 184, 176] // #16B8B0
const rgba = (c: readonly number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`
const mix = (a: readonly number[], b: readonly number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

type V3 = [number, number, number]

function rotate([x, y, z]: V3, rx: number, ry: number, rz = 0): V3 {
  // Y then X then Z.
  let cx = Math.cos(ry)
  let sx = Math.sin(ry)
  const x1 = x * cx + z * sx
  const z1 = -x * sx + z * cx
  cx = Math.cos(rx)
  sx = Math.sin(rx)
  const y2 = y * cx - z1 * sx
  const z2 = y * sx + z1 * cx
  cx = Math.cos(rz)
  sx = Math.sin(rz)
  return [x1 * cx - y2 * sx, x1 * sx + y2 * cx, z2]
}

/** Glassy sphere: bright specular highlight → colour → soft rim. */
function sphere(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, col: readonly number[], a: number) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r)
  g.addColorStop(0, `rgba(255,255,255,${0.95 * a})`)
  g.addColorStop(0.32, rgba(mix(col, [255, 255, 255], 0.35), 0.85 * a))
  g.addColorStop(0.85, rgba(col, 0.9 * a))
  g.addColorStop(1, rgba(mix(col, [10, 30, 70], 0.4), 0.6 * a))
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

// Ball-and-stick molecules (unit coordinates).
const RING: V3[] = Array.from({ length: 6 }, (_, i) => {
  const a = (i / 6) * Math.PI * 2
  return [Math.cos(a), Math.sin(a), 0] as V3
})
const MOL_A = {
  atoms: [...RING, [2, 0, 0.2], [-1, 1.73, -0.3], [-1, -1.73, 0.4], [2.9, 0.6, 0.1]] as V3[],
  bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [2, 7], [4, 8], [6, 9]] as [number, number][],
  big: [6, 7, 8] as number[],
}
const MOL_B = {
  atoms: [[0, 0, 0], [1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1], [1.9, 1.9, 1.4]] as V3[],
  bonds: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5]] as [number, number][],
  big: [0] as number[],
}

type Particle = { x: number; y: number; vx: number; vy: number; r: number; teal: boolean; ph: number }

export default function HeroScience({ state, reduce }: { state: ScienceState; reduce: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let mobile = false
    let particles: Particle[] = []
    let raf = 0
    let last = 0
    let visible = true
    let running = false
    let px = 0
    let py = 0
    let tx = 0
    let ty = 0
    const start = performance.now()

    const seed = () => {
      const n = mobile ? 34 : 70
      particles = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.14,
        r: 1.2 + Math.random() * 2.6,
        teal: Math.random() < 0.45,
        ph: Math.random() * Math.PI * 2,
      }))
    }

    const drawParticles = (t: number, a: number, oy: number) => {
      const link = mobile ? 80 : 118
      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const ay = p.y + oy
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < link) {
            ctx.strokeStyle = rgba(BLUE, (1 - d / link) * 0.16 * a)
            ctx.beginPath()
            ctx.moveTo(p.x, ay)
            ctx.lineTo(q.x, q.y + oy)
            ctx.stroke()
          }
        }
      }
      for (const p of particles) {
        const pulse = 0.75 + 0.25 * Math.sin(t * 1.3 + p.ph)
        const col = p.teal ? TEAL : BLUE
        // cell: soft halo + nucleus
        const g = ctx.createRadialGradient(p.x, p.y + oy, 0, p.x, p.y + oy, p.r * 3.2)
        g.addColorStop(0, rgba(col, 0.42 * a * pulse))
        g.addColorStop(1, rgba(col, 0))
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y + oy, p.r * 3.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = rgba(col, 0.55 * a)
        ctx.beginPath()
        ctx.arc(p.x, p.y + oy, p.r * 0.7, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const step = (dt: number) => {
      for (const p of particles) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (p.x < -20) p.x = w + 20
        if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20
        if (p.y > h + 20) p.y = -20
      }
    }

    const drawDNA = (t: number, a: number, build: number, ox: number, oy: number) => {
      const cx = (mobile ? w * 0.9 : w * 0.87) + ox
      const cy = h * 0.5 + oy
      const len = mobile ? h * 0.5 : Math.min(h * 0.7, 620)
      const R = mobile ? 22 : Math.max(34, Math.min(w * 0.04, 58))
      const n = mobile ? 22 : 34
      const f = 520
      const tilt = 0.22
      const items: { z: number; draw: () => void }[] = []
      const shown = Math.max(0, Math.min(n, Math.round(n * build)))
      for (let i = 0; i < shown; i++) {
        const u = i / (n - 1)
        const yy = (u - 0.5) * len
        const th = u * Math.PI * 2 * 3.1 + t * 0.55
        const A = rotate([Math.cos(th) * R, yy, Math.sin(th) * R], 0, 0, tilt)
        const B = rotate([Math.cos(th + Math.PI) * R, yy, Math.sin(th + Math.PI) * R], 0, 0, tilt)
        const pa = f / (f + A[2] * 2.2)
        const pb = f / (f + B[2] * 2.2)
        const ax = cx + A[0] * pa
        const ay = cy + A[1] * pa
        const bx = cx + B[0] * pb
        const by = cy + B[1] * pb
        const zMid = (A[2] + B[2]) / 2
        items.push({
          z: zMid - 1000,
          draw: () => {
            const gl = ctx.createLinearGradient(ax, ay, bx, by)
            gl.addColorStop(0, rgba(BLUE, 0.35 * a))
            gl.addColorStop(1, rgba(TEAL, 0.35 * a))
            ctx.strokeStyle = gl
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.stroke()
          },
        })
        const depthA = (A[2] / R + 1) / 2
        const depthB = (B[2] / R + 1) / 2
        items.push({ z: A[2], draw: () => sphere(ctx, ax, ay, (mobile ? 3.2 : 4.8) * (0.7 + depthA * 0.6), BLUE, a * (0.45 + 0.55 * depthA)) })
        items.push({ z: B[2], draw: () => sphere(ctx, bx, by, (mobile ? 3.2 : 4.8) * (0.7 + depthB * 0.6), TEAL, a * (0.45 + 0.55 * depthB)) })
      }
      // Backbones (behind nodes).
      for (const strand of [0, Math.PI]) {
        ctx.beginPath()
        for (let i = 0; i < shown; i++) {
          const u = i / (n - 1)
          const th = u * Math.PI * 2 * 3.1 + t * 0.55 + strand
          const P = rotate([Math.cos(th) * R, (u - 0.5) * len, Math.sin(th) * R], 0, 0, tilt)
          const p = f / (f + P[2] * 2.2)
          const x = cx + P[0] * p
          const y = cy + P[1] * p
          if (i) ctx.lineTo(x, y)
          else ctx.moveTo(x, y)
        }
        ctx.strokeStyle = rgba(strand ? TEAL : BLUE, 0.28 * a)
        ctx.lineWidth = 2.4
        ctx.stroke()
      }
      items.sort((p, q) => p.z - q.z).forEach((it) => it.draw())
    }

    const drawMolecule = (
      mol: typeof MOL_A,
      cx: number,
      cy: number,
      scale: number,
      rx: number,
      ry: number,
      a: number,
      col: readonly number[],
      col2: readonly number[],
    ) => {
      const f = 420
      const pts = mol.atoms.map((p) => {
        const r = rotate([p[0] * scale, p[1] * scale, p[2] * scale], rx, ry)
        const k = f / (f + r[2])
        return { x: cx + r[0] * k, y: cy + r[1] * k, z: r[2], k }
      })
      ctx.lineCap = 'round'
      for (const [i, j] of mol.bonds) {
        const A = pts[i]
        const B = pts[j]
        ctx.strokeStyle = rgba(mix(col, col2, 0.5), 0.32 * a)
        ctx.lineWidth = Math.max(2, scale * 0.12)
        ctx.beginPath()
        ctx.moveTo(A.x, A.y)
        ctx.lineTo(B.x, B.y)
        ctx.stroke()
      }
      pts
        .map((p, i) => ({ ...p, i }))
        .sort((p, q) => p.z - q.z)
        .forEach((p) => {
          const big = mol.big.includes(p.i)
          const depth = Math.max(0, Math.min(1, (p.z / (scale * 2) + 1) / 2))
          sphere(ctx, p.x, p.y, scale * (big ? 0.34 : 0.24) * p.k, big ? col2 : col, a * (0.55 + 0.45 * depth))
        })
    }

    const render = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h)
      // ease pointer
      px += (tx - px) * 0.05
      py += (ty - py) * 0.05
      const prog = state.progress
      if (!reduce) step(dt)
      const intro = reduce ? 1 : state.intro
      const reveal = reduce ? 1 : state.reveal
      // Parallax: each layer moves at its own speed with scroll + pointer.
      drawParticles(t, intro, -prog * h * 0.18)
      if (reveal > 0) {
        const e = 1 - Math.pow(1 - reveal, 3)
        drawDNA(t, e * (mobile ? 0.55 : 1), reveal, px * 14, -prog * h * 0.42 + py * 8)
        drawMolecule(
          MOL_A,
          (mobile ? w * 0.13 : w * 0.11) + px * 22,
          h * (mobile ? 0.78 : 0.66) - prog * h * 0.55 + py * 12,
          (mobile ? 18 : Math.min(46, w * 0.034)) * (0.75 + 0.25 * e),
          t * 0.35 + 0.4,
          t * 0.5,
          e * (mobile ? 0.6 : 0.95),
          BLUE,
          TEAL,
        )
        if (!mobile) {
          drawMolecule(
            MOL_B,
            w * 0.72 + px * 30,
            h * 0.86 - prog * h * 0.7 + py * 16,
            Math.min(30, w * 0.022) * (0.75 + 0.25 * e),
            t * 0.45,
            t * 0.38 + 1,
            e * 0.85,
            TEAL,
            BLUE,
          )
        }
      }
    }

    const resize = () => {
      const r = el.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      w = r.width
      h = r.height
      mobile = w < 768
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      render((performance.now() - start) / 1000, 0)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(64, now - last || 16)
      last = now
      render((now - start) / 1000, dt / 16)
    }
    const play = () => {
      if (reduce || running || !visible || document.hidden) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const fine = window.matchMedia('(pointer: fine)').matches
    if (fine && !reduce) window.addEventListener('pointermove', onMove, { passive: true })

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
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduce, state])

  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 z-[1] h-full w-full" />
}
