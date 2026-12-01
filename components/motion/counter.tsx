"use client"

import { useEffect, useRef } from "react"
import { loadGsap, prefersReducedMotion } from "@/lib/motion"

interface CounterProps {
  value: number
  /** Appended after the number, e.g. "+". */
  suffix?: string
  prefix?: string
  duration?: number
  /** App locale ("ar" | "en"): picks the digit set, same on server and client. */
  locale?: string
  className?: string
}

const formatters: Record<string, Intl.NumberFormat> = {}
function formatterFor(locale: string) {
  const tag = locale === "en" ? "en-US" : "ar-EG"
  return (formatters[tag] ??= new Intl.NumberFormat(tag, { maximumFractionDigits: 0 }))
}

/**
 * Number that counts up the first time it scrolls into view.
 *
 * The server renders the final value, so crawlers, no-JS users and
 * reduced-motion users always see the real number. The DOM text is updated
 * directly (no React re-render per frame).
 */
export function Counter({ value, suffix = "", prefix = "", duration = 1.8, locale = "ar", className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const text = (n: number) => `${prefix}${formatterFor(locale).format(Math.round(n))}${suffix}`

  useEffect(() => {
    const el = ref.current
    if (!el || value <= 0 || prefersReducedMotion()) return

    let cancelled = false
    let ctx: { revert: () => void } | undefined

    loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        ctx = gsap.context(() => {
          const state = { n: 0 }
          el.textContent = text(0)
          gsap.to(state, {
            n: value,
            duration,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = text(state.n)
            },
            onComplete: () => {
              el.textContent = text(value)
            },
            scrollTrigger: { trigger: el, start: "top 99%", once: true },
          })
        }, el)
      })
      .catch(() => {
        el.textContent = text(value)
      })

    return () => {
      cancelled = true
      ctx?.revert()
      if (el) el.textContent = text(value)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, suffix, prefix, locale])

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {text(value)}
    </span>
  )
}
