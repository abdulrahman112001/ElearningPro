"use client"

import { createElement, useEffect, useRef, type ElementType } from "react"
import { cn } from "@/lib/utils"
import { loadGsap, prefersReducedMotion } from "@/lib/motion"

interface TextRevealProps {
  text: string
  as?: ElementType
  className?: string
  /** Extra classes for every word (e.g. "gradient-text"). */
  wordClassName?: string
  delay?: number
  stagger?: number
  /** "load" plays immediately (hero); "scroll" waits until the text is in view. */
  trigger?: "load" | "scroll"
}

/**
 * Headline reveal: each word slides up out of a mask.
 *
 * Words, never letters: splitting Arabic into characters breaks letter
 * joining. The full sentence stays available to screen readers through an
 * sr-only copy, while the animated words are aria-hidden.
 */
export function TextReveal({
  text,
  as = "span",
  className,
  wordClassName,
  delay = 0,
  stagger = 0.07,
  trigger = "load",
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const words = text.split(/\s+/).filter(Boolean)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    let cancelled = false
    let ctx: { revert: () => void } | undefined

    loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        ctx = gsap.context(() => {
          gsap.fromTo(
            el.querySelectorAll("[data-word]"),
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1,
              ease: "expo.out",
              delay,
              stagger,
              ...(trigger === "scroll" ? { scrollTrigger: { trigger: el, start: "top 90%", once: true } } : {}),
            }
          )
        }, el)
      })
      .catch(() => {
        el.querySelectorAll<HTMLElement>("[data-word]").forEach((w) => {
          w.style.transform = "none"
          w.style.opacity = "1"
        })
      })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [text, delay, stagger, trigger])

  return createElement(
    as,
    { ref, className },
    <span className="sr-only">{text}</span>,
    <span aria-hidden="true">
      {words.map((word, i) => (
        // Vertical padding keeps Arabic diacritics and descenders from being clipped by the mask.
        <span key={`${word}-${i}`} className="inline-block overflow-hidden py-[0.12em] -my-[0.12em] align-bottom">
          <span data-word className={cn("inline-block will-change-transform", wordClassName)}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  )
}
