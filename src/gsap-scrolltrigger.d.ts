// gsap 3.15's package exports map 'gsap/ScrollTrigger' to
// './types/ScrollTrigger.d.ts', but the shipped file is named
// 'scroll-trigger.d.ts' — TypeScript cannot resolve it. Declare the
// module locally instead of patching node_modules.
declare module 'gsap/ScrollTrigger' {
  const ScrollTrigger: {
    update: () => void
    registerPlugin?: (...args: unknown[]) => void
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any
  }
  export { ScrollTrigger }
  export default ScrollTrigger
}
