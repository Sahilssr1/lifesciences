import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// ─────────────────────────────────────────────────────────────
// WaveMembrane — the flowing membrane "wave form" from the
// somya-lifescience hero (its MoleculeHero scene), ported into
// this hero as the living surface behind the flasks. Two
// layered, vertex-coloured wave sheets (deep science blue →
// mid teal-blue → pale ice) driven by one shared surface
// equation, with pale filament lines riding the top sheet.
// The equation and colours are the source site's own; the
// DNA/molecule accents from the source scene are not carried
// over. The scene around it (FlaskScene) replicates the
// source's orthographic camera, composition scale and light
// rig. One deliberate deviation, at Rohan's direction
// (2026-11-30): the material finish is softened to roughness
// .55 / metalness .02 (source: .33 / .10) — the full-frame
// hero exposes the membrane's deep teal band, which at the
// source finish threw bright satin streaks on real GPUs; the
// softer finish keeps the whole wave pale and diffuse.
// ─────────────────────────────────────────────────────────────

function surfaceY(x: number, f: number, layer: number, t: number) {
  return .34 * x + 1.02 * Math.sin(x * .66 - t * 1.05 + layer * .75) + f * (1.35 + .42 * Math.cos(x * .42 - t * .52)) + layer * .95
}
function surfaceZ(x: number, f: number, layer: number, t: number) {
  return -1.15 - layer * .62 + 1.28 * Math.cos(f * Math.PI * .86 + x * .58 - t * .8 + layer * .65) + .34 * Math.sin(x * 1.2 - t * .65)
}

function Membrane({ layer = 0, compact }: { layer?: number; compact: boolean }) {
  const elapsed = useRef(0)
  const nx = compact ? 32 : 56
  const ny = compact ? 12 : 18
  const geometry = useMemo(() => {
    const positions: number[] = [], colors: number[] = [], indices: number[] = []
    const deep = new THREE.Color(layer === 0 ? '#216d9f' : '#719fb9')
    const mid = new THREE.Color(layer === 0 ? '#63bacb' : '#b1d7e2')
    const pale = new THREE.Color('#eaf6fa'), c = new THREE.Color()
    for (let i = 0; i <= nx; i++) {
      const x = (i / nx - .5) * 15
      for (let j = 0; j <= ny; j++) {
        const f = j / ny * 2 - 1
        positions.push(x, surfaceY(x, f, layer, 0), surfaceZ(x, f, layer, 0))
        const tint = .5 + .5 * Math.cos(f * Math.PI * .8 + x * .56 + layer * .4)
        c.copy(deep).lerp(mid, tint).lerp(pale, .13 + .25 * Math.pow(Math.abs(f), 1.5))
        colors.push(c.r, c.g, c.b)
        if (i < nx && j < ny) { const k = i * (ny + 1) + j; indices.push(k, k + ny + 1, k + 1, k + 1, k + ny + 1, k + ny + 2) }
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage))
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    g.setIndex(indices); g.computeVertexNormals()
    ;(g.getAttribute('normal') as THREE.BufferAttribute).setUsage(THREE.DynamicDrawUsage)
    return g
  }, [layer, nx, ny])
  useEffect(() => () => geometry.dispose(), [geometry])
  const phases = useMemo(() => Array.from({ length: ny + 1 }, (_, j) => {
    const f = j / ny * 2 - 1, a = f * Math.PI * .86
    return { f, cos: Math.cos(a), sin: Math.sin(a) }
  }), [ny])
  useFrame((_, delta) => {
    elapsed.current += Math.min(delta, .05)
    const t = elapsed.current * .58
    const p = geometry.getAttribute('position'), n = geometry.getAttribute('normal')
    for (let i = 0; i <= nx; i++) {
      const x = (i / nx - .5) * 15, a = x * .66 - t * 1.05 + layer * .75, b = x * .42 - t * .52
      const z = x * .58 - t * .8 + layer * .65, w = x * 1.2 - t * .65
      const baseY = .34 * x + 1.02 * Math.sin(a) + layer * .95
      const dyBase = .34 + 1.02 * .66 * Math.cos(a), dyf = 1.35 + .42 * Math.cos(b), dySlope = -.42 * .42 * Math.sin(b)
      const baseZ = -1.15 - layer * .62 + .34 * Math.sin(w), dzBase = .34 * 1.2 * Math.cos(w)
      const cz = Math.cos(z), sz = Math.sin(z)
      for (let j = 0; j <= ny; j++) {
        const q = phases[j], k = i * (ny + 1) + j
        const sin = q.sin * cz + q.cos * sz, cos = q.cos * cz - q.sin * sz
        const dyx = dyBase + q.f * dySlope, dzx = dzBase - 1.28 * .58 * sin, dzf = -1.28 * Math.PI * .86 * sin
        const nnx = dyx * dzf - dzx * dyf, inv = 1 / Math.hypot(nnx, dzf, dyf)
        p.setXYZ(k, x, baseY + q.f * dyf, baseZ + 1.28 * cos)
        n.setXYZ(k, nnx * inv, -dzf * inv, dyf * inv)
      }
    }
    p.needsUpdate = true; n.needsUpdate = true
  })
  return (
    <mesh geometry={geometry} rotation={[0, 0, -.06]} frustumCulled={false}>
      <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={.55} metalness={.02} transparent={layer !== 0} opacity={layer === 0 ? 1 : .72} depthWrite={layer === 0} />
    </mesh>
  )
}

function MembraneFilaments() {
  const elapsed = useRef(0)
  const lines = useMemo(() => Array.from({ length: 3 }, (_, i) => {
    const f = -.75 + i * .75
    const positions = new Float32Array(57 * 3)
    for (let j = 0; j <= 56; j++) { const x = (j / 56 - .5) * 15; positions.set([x, surfaceY(x, f, 0, 0), surfaceZ(x, f, 0, 0) + .05], j * 3) }
    const g = new THREE.BufferGeometry()
    const p = new THREE.BufferAttribute(positions, 3); p.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', p)
    const material = new THREE.LineBasicMaterial({ color: '#e0f7fc', transparent: true, opacity: .72, depthWrite: false })
    const line = new THREE.Line(g, material); line.frustumCulled = false
    return { line, f }
  }), [])
  useEffect(() => () => { for (const { line } of lines) { line.geometry.dispose(); (line.material as THREE.Material).dispose() } }, [lines])
  useFrame((_, delta) => {
    elapsed.current += Math.min(delta, .05)
    const t = elapsed.current * .58
    for (const { line, f } of lines) {
      const p = line.geometry.getAttribute('position')
      for (let j = 0; j <= 56; j++) { const x = (j / 56 - .5) * 15; p.setXYZ(j, x, surfaceY(x, f, 0, t), surfaceZ(x, f, 0, t) + .05) }
      p.needsUpdate = true
    }
  })
  return <group rotation={[0, 0, -.06]}>{lines.map(({ line }, i) => <primitive key={i} object={line} />)}</group>
}


function DepthParticles() {
  const cloud = useRef<THREE.Points>(null)
  const time = useRef(0)
  useFrame((_, delta) => {
    time.current += Math.min(delta, .05)
    if (cloud.current) {
      cloud.current.rotation.z = Math.sin(time.current * .17) * .12
      cloud.current.position.y = Math.sin(time.current * .45) * .13
    }
  })
  const geometry = useMemo(() => {
    const pts = new Float32Array(65 * 3)
    for (let i = 0; i < 65; i++) {
      pts[i * 3] = Math.sin(i * 2.39996) * 5.8
      pts[i * 3 + 1] = Math.cos(i * 1.37) * 3.8
      pts[i * 3 + 2] = -2.4 + Math.sin(i * .8) * .8
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pts, 3))
    return g
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <points ref={cloud} geometry={geometry}>
      <pointsMaterial color="#71a9c5" size={.035} transparent opacity={.5} depthWrite={false} />
    </points>
  )
}


type AccentPosition = [number, number, number]

// Life-science accents from the same source scene (added
// 2026-11-30 at Rohan's direction): a slowly rotating DNA
// double helix and two molecule clusters, floating over the
// wave. Ported from somya-lifescience's ScientificAccent —
// same geometry, colours and gentle float/spin motion.
/** `ride`: instead of floating at a fixed point, the accent sits INSIDE
 * the wave — every frame it is placed on the top membrane's own surface
 * (same equation and clock rate as Membrane) at sheet coordinate `f`
 * (−1…1 across the band), sunk by `depth` so the sheet passes through
 * it. Added 2026-12-01 at the owner's request. */
type Ride = { f: number; depth?: number }

function ScientificAccent({ position, kind, scale = 1, phase = 0, ride }: { position: AccentPosition; kind: 'dna' | 'molecule'; scale?: number; phase?: number; ride?: Ride }) {
  const anchor = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const elapsed = useRef(0)
  const { curves, nodes, bonds } = useMemo(() => {
    const point = (t: number, offset: number) => new THREE.Vector3(.37 * Math.cos(t * Math.PI * 3.4 + offset), (t - .5) * 2.1, .37 * Math.sin(t * Math.PI * 3.4 + offset))
    const curves = kind === 'dna' ? [0, Math.PI].map((o) => new THREE.CatmullRomCurve3(Array.from({ length: 49 }, (_, i) => point(i / 48, o)))) : []
    const nodes = kind === 'molecule' ? Array.from({ length: 6 }, (_, i) => new THREE.Vector3(.62 * Math.cos(i * Math.PI / 3), .62 * Math.sin(i * Math.PI / 3), i % 2 * .12)) : []
    const pairs: [THREE.Vector3, THREE.Vector3][] = kind === 'dna' ? Array.from({ length: 10 }, (_, i) => [point(i / 9, 0), point(i / 9, Math.PI)] as [THREE.Vector3, THREE.Vector3]) : nodes.map((pt, i) => [pt, nodes[(i + 1) % 6]] as [THREE.Vector3, THREE.Vector3])
    const bonds = pairs.map(([a, b]) => {
      const direction = b.clone().sub(a)
      return { p: a.clone().add(b).multiplyScalar(.5), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize()), length: direction.length() }
    })
    return { curves, nodes, bonds }
  }, [kind])
  useFrame((_, delta) => {
    elapsed.current += Math.min(delta, .05)
    const t = elapsed.current
    if (anchor.current) {
      if (ride) {
        // Same time base as Membrane (elapsed × .58), layer 0.
        const wt = t * .58
        const x = position[0]
        const y = surfaceY(x, ride.f, 0, wt)
        // The membrane mesh is rotated −0.06 rad about Z — apply the
        // same tilt so the accent sits exactly on the sheet.
        const c = Math.cos(-.06)
        const sn = Math.sin(-.06)
        anchor.current.position.set(x * c - y * sn, x * sn + y * c, surfaceZ(x, ride.f, 0, wt) - (ride.depth ?? 0))
      } else {
        anchor.current.position.y = position[1] + .14 * Math.sin(t * .75 + phase)
      }
    }
    if (spin.current) {
      spin.current.rotation.y = phase + t * .16
      spin.current.rotation.x = .22 * Math.sin(t * .42 + phase)
    }
  })
  return (
    <group ref={anchor} position={position} scale={scale} rotation={[0, 0, kind === 'dna' ? -.62 : .25]}>
      <group ref={spin} rotation={[0, phase, 0]}>
        {curves.map((curve, i) => (
          <mesh key={i}>
            <tubeGeometry args={[curve, 36, .065, 6, false]} />
            <meshStandardMaterial color={i ? '#64c5c9' : '#287cba'} roughness={.25} metalness={.12} />
          </mesh>
        ))}
        {bonds.map((b, i) => (
          <mesh key={i} position={b.p} quaternion={b.q}>
            <cylinderGeometry args={[.035, .035, b.length, 8]} />
            <meshStandardMaterial color="#91bacc" roughness={.32} />
          </mesh>
        ))}
        {nodes.map((pt, i) => (
          <mesh key={i} position={pt}>
            <sphereGeometry args={[i % 3 === 0 ? .18 : .13, 10, 8]} />
            <meshStandardMaterial color={i % 3 === 0 ? '#52b9bd' : '#a8d1e6'} roughness={.26} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export default function WaveComposition({ compact }: { compact: boolean }) {
  const { width, height } = useThree((s) => s.viewport)
  const composition = useRef<THREE.Group>(null)
  const elapsed = useRef(0)
  // The source scene's slow composition sway (same rates and
  // amplitudes).
  useFrame((_, delta) => {
    elapsed.current += Math.min(delta, .05)
    const t = elapsed.current
    if (composition.current) {
      composition.current.rotation.y = Math.sin(t * .25) * .10
      composition.current.rotation.x = Math.sin(t * .19) * .055
      composition.current.rotation.z = Math.sin(t * .16) * .03
    }
  })
  // Source framing: scale the composition to the viewport and
  // anchor it as the original does (portrait screens anchor
  // the composition low, under the hero copy).
  const scale = Math.min(width / (compact ? 9.6 : 9.9), height / 7.1)
  const y = compact ? -height / 2 + Math.min(height * .46, width * .33) : 0
  return (
    <group ref={composition} scale={scale} position={[width * .01, y, 0]}>
      <DepthParticles />
      <Membrane layer={1} compact={compact} />
      <Membrane layer={0} compact={compact} />
      <MembraneFilaments />
      {/* DNA + molecules ride INSIDE the wave (2026-12-01): placed on
          the top membrane's surface every frame, so they travel with
          the flowing sheet instead of floating above/below it. */}
      {/* depth < 0 lifts an accent just in front of the sheet (fully
          visible, still travelling with it); > 0 sinks it into it. */}
      <ScientificAccent kind="dna" position={[-3.3, 0, 0]} scale={.85} phase={.7} ride={{ f: .1, depth: -.45 }} />
      <ScientificAccent kind="molecule" position={[.6, 0, 0]} scale={.72} phase={1.8} ride={{ f: -.35, depth: -.2 }} />
      <ScientificAccent kind="molecule" position={[3.1, 0, 0]} scale={.6} phase={3.1} ride={{ f: -.45, depth: -.2 }} />
    </group>
  )
}
