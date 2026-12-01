"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { hasFinePointer, loadGsap, prefersReducedMotion, usesNativeScroll } from "@/lib/motion"

/**
 * Boots the motion engine once for the whole app:
 *  - preloads GSAP (so `html.motion-ready` flips and revealed content shows),
 *  - runs Lenis smooth scrolling on public pages for mouse users, wired to
 *    GSAP's ticker so ScrollTrigger and Lenis share a single frame loop,
 *  - refreshes scroll triggers after every client navigation.
 *
 * Dashboards, the lesson player and live rooms keep native scrolling, and
 * touch devices or reduced-motion users never get smooth scrolling at all.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const native = usesNativeScroll(pathname)

  // Load GSAP right after hydration so reveal states resolve quickly.
  useEffect(() => {
    if (prefersReducedMotion()) return
    loadGsap().catch(() => undefined)
  }, [])

  // Smooth scrolling lifecycle: created for public pages, destroyed on app screens.
  useEffect(() => {
    if (native || prefersReducedMotion() || !hasFinePointer()) return

    let disposed = false
    let cleanup: (() => void) | undefined

    Promise.all([loadGsap(), import("lenis")])
      .then(([{ gsap, ScrollTrigger }, lenisModule]) => {
        if (disposed) return
        const Lenis = lenisModule.default
        const lenis = new Lenis({
          lerp: 0.1,
          wheelMultiplier: 1,
          smoothWheel: true,
          anchors: true,
        })

        lenis.on("scroll", ScrollTrigger.update)
        const tick = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)

        // Radix dialogs lock the body; pause Lenis so the page can't scroll behind them.
        const sync = () => {
          if (document.body.hasAttribute("data-scroll-locked")) lenis.stop()
          else lenis.start()
        }
        const observer = new MutationObserver(sync)
        observer.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked", "style"] })

        cleanup = () => {
          observer.disconnect()
          gsap.ticker.remove(tick)
          lenis.destroy()
        }
      })
      .catch(() => undefined)

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [native])

  // New route = new layout: recalculate trigger positions once content is in.
  useEffect(() => {
    if (prefersReducedMotion()) return
    let cancelled = false
    const id = window.setTimeout(() => {
      loadGsap()
        .then(({ ScrollTrigger }) => {
          if (!cancelled) ScrollTrigger.refresh()
        })
        .catch(() => undefined)
    }, 120)
    return () => {
      cancelled = true
      window.clearTimeout(id)
    }
  }, [pathname])

  return <>{children}</>
}
