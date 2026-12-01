"use client"

import { createElement, useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react"
import { loadGsap, prefersReducedMotion } from "@/lib/motion"

interface RevealProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  /** Element to render. Defaults to a div. */
  as?: ElementType
  /** Seconds to wait before the animation starts. */
  delay?: number
  /** Start offset in px (positive = rises up into place). */
  y?: number
  x?: number
  duration?: number
  /**
   * Stagger mode: instead of animating the wrapper, animate every descendant
   * marked with `data-reveal-item`, this many seconds apart.
   */
  stagger?: number
  /** ScrollTrigger start position. */
  start?: string
}

/**
 * Scroll-triggered entrance animation.
 *
 * Content is hidden by CSS only while the motion engine is expected to run
 * (`html.motion-ok`, see globals.css), so no-JS, reduced-motion and failed
 * chunk loads all fall back to fully visible content. Only transform and
 * opacity are animated, so nothing shifts the layout.
 */
export function Reveal({
  children,
  className,
  style,
  as = "div",
  delay = 0,
  y = 28,
  x = 0,
  duration = 0.9,
  stagger,
  start = "top 88%",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const grouped = stagger !== undefined

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    let cancelled = false
    let ctx: { revert: () => void } | undefined

    loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        ctx = gsap.context(() => {
          const targets = grouped ? Array.from(el.querySelectorAll("[data-reveal-item]")) : [el]
          if (targets.length === 0) return
          gsap.fromTo(
            targets,
            { opacity: 0, y, x },
            {
              opacity: 1,
              y: 0,
              x: 0,
              duration,
              delay,
              stagger: grouped ? stagger : 0,
              clearProps: "transform",
              scrollTrigger: { trigger: el, start, once: true },
            }
          )
        }, el)
      })
      .catch(() => {
        // Animation engine unavailable: show the content instead of hiding it.
        el.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((n) => (n.style.opacity = "1"))
        el.style.opacity = "1"
      })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [grouped, stagger, delay, y, x, duration, start])

  return createElement(
    as,
    { ref, className, style, ...(grouped ? {} : { "data-reveal": "" }) },
    children
  )
}
