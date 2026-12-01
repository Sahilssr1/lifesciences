import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'
import WaveComposition from './WaveMembrane'

// ─────────────────────────────────────────────────────────────
// WaveCanvas — the hero's 3D wave, ported from the
// somya-lifescience-new hero (FlaskCanvas + FlaskScene) with the
// same rendering setup: ORTHOGRAPHIC camera (zoom 85), opaque
// #fafcff background, the exact light rig (hemisphere wash, key
// light, slowly sweeping cyan highlight) and WaveComposition
// (layered membrane sheets, filaments, depth particles, DNA
// helix + two molecules, slow composition sway).
// Difference from the source: the SOMYA LIFE SCIENCES brand
// plane is NOT included (removed at the owner's request), and
// there is no pinned scroll rig — the wave simply lives.
// Lazy-loaded by Hero.tsx after a WebGL check; rendering pauses
// when the hero is off screen or the tab is hidden (`active`).
// ─────────────────────────────────────────────────────────────

function WaveScene({ compact }: { compact: boolean }) {
  const highlight = useRef<THREE.DirectionalLight>(null!)
  useFrame((state) => {
    // The source scene's sweeping highlight (same rates).
    if (highlight.current) {
      const et = state.clock.elapsedTime
      highlight.current.position.x = 4 + Math.sin(et * 0.27) * 2
      highlight.current.intensity = 1.5 + Math.sin(et * 0.32) * 0.22
    }
  })
  return (
    <>
      <color attach="background" args={['#fafcff']} />
      <hemisphereLight args={['#ffffff', '#7394ab', 2.2]} />
      <directionalLight position={[-5, 6, 8]} intensity={2.8} />
      <directionalLight ref={highlight} position={[4, -1, 4]} intensity={1.5} color="#b0e7ed" />
      <WaveComposition compact={compact} />
    </>
  )
}

export default function WaveCanvas({ lowPower, compact, active }: { lowPower: boolean; compact: boolean; active: boolean }) {
  return (
    <Canvas
      dpr={compact ? 0.85 : [1, 1.15]}
      gl={{ antialias: true, alpha: false, powerPreference: lowPower ? 'low-power' : 'high-performance' }}
      orthographic
      camera={{ position: [0, 0, 14], zoom: 85, near: 0.1, far: 100 }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden
    >
      <Suspense fallback={null}>
        <WaveScene compact={compact} />
      </Suspense>
    </Canvas>
  )
}
