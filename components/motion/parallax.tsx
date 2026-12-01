"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { DESKTOP_QUERY, loadGsap } from "@/lib/motion"

interface ParallaxProps {
  children: ReactNode
  className?: string
  /** Distance in px the layer travels over the section (positive = moves slower than the page). */
  distance?: number
}

/**
 * Scroll-linked drift for decorative layers. Desktop + motion-friendly
 * setups only (gsap.matchMedia reverts everything automatically when the
 * query stops matching, e.g. on rotation or when the user toggles
 * reduced motion).
 */
export function Parallax({ children, className, distance = 60 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let cancelled = false
    let mm: { revert: () => void } | undefined

    loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        const matcher = gsap.matchMedia()
        matcher.add(`${DESKTOP_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
          gsap.fromTo(
            el,
            { y: -distance / 2 },
            {
              y: distance / 2,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
            }
          )
        })
        mm = matcher
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
      mm?.revert()
    }
  }, [distance])

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  )
}
