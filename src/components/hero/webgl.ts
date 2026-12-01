// Tiny capability checks for the cinematic hero — kept in
// their own module so importing them never pulls in three.js
// (the canvas itself is lazy-loaded only when these pass).

export function webglAvailable(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext('webgl2') || c.getContext('webgl'))
    )
  } catch {
    return false
  }
}

/** Conservative low-power heuristic: few cores, little memory,
 * or a small screen with a modest CPU → cheaper glass, lower
 * DPR, no shadow map. */
export function lowPowerDevice(): boolean {
  const cores = navigator.hardwareConcurrency ?? 8
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
  const small = window.matchMedia('(max-width: 820px)').matches
  return cores <= 4 || mem <= 4 || (small && cores <= 6)
}
