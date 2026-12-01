/**
 * Motion engine helpers (client only).
 *
 * GSAP is loaded lazily with a dynamic import, so it never lands in the
 * initial JS bundle: the first paint stays fast and the animation chunk is
 * fetched right after hydration. Every component goes through `loadGsap()`
 * so the library is downloaded, registered and configured exactly once.
 */

type GsapModule = typeof import("gsap")
type ScrollTriggerModule = typeof import("gsap/ScrollTrigger")

export type GsapBundle = {
  gsap: GsapModule["gsap"]
  ScrollTrigger: ScrollTriggerModule["ScrollTrigger"]
}

let bundle: Promise<GsapBundle> | null = null

export function loadGsap(): Promise<GsapBundle> {
  if (!bundle) {
    bundle = Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([g, s]) => {
        const gsap = g.gsap ?? (g as unknown as { default: GsapModule["gsap"] }).default
        gsap.registerPlugin(s.ScrollTrigger)
        gsap.defaults({ ease: "power3.out", duration: 0.8 })
        // Mobile browsers resize the viewport when the URL bar collapses;
        // refreshing every time would make scroll animations jump.
        s.ScrollTrigger.config({ ignoreMobileResize: true })
        document.documentElement.classList.add("motion-ready")
        return { gsap, ScrollTrigger: s.ScrollTrigger }
      })
      .catch((error) => {
        // Never leave content hidden if the animation chunk fails to load.
        bundle = null
        document.documentElement.classList.add("motion-failsafe")
        throw error
      })
  }
  return bundle
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/** Mouse / trackpad users. Touch devices skip hover-only effects entirely. */
export function hasFinePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches
}

/** Heavy decorative effects (particles, parallax) only run from this width up. */
export const DESKTOP_QUERY = "(min-width: 1024px)"

export function isDesktopViewport(): boolean {
  return typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches
}

/** Routes that keep native scrolling: dense app screens with their own scroll areas. */
export const NATIVE_SCROLL_PREFIXES = [
  "/student",
  "/instructor",
  "/admin",
  "/parent",
  "/org",
  "/live",
  "/checkin",
] as const

export function usesNativeScroll(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  if (/^\/courses\/[^/]+\/(learn|lessons)/.test(pathname)) return true
  return NATIVE_SCROLL_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))
}
