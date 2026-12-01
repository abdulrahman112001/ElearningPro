"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { hasFinePointer, loadGsap, prefersReducedMotion } from "@/lib/motion"

interface MagneticProps {
  children: ReactNode
  className?: string
  /** 0-1: how far the element follows the cursor. */
  strength?: number
}

/**
 * Wraps a button or link so it drifts toward the cursor and springs back.
 * Mouse users only; touch and reduced-motion users get the plain element.
 * GSAP is only requested the first time the pointer gets near.
 */
export function Magnetic({ children, className, strength = 0.28 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !hasFinePointer()) return

    let cancelled = false
    let teardown: (() => void) | undefined

    const arm = () => {
      loadGsap()
        .then(({ gsap }) => {
          if (cancelled) return
          const moveX = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" })
          const moveY = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" })

          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect()
            moveX((e.clientX - (r.left + r.width / 2)) * strength)
            moveY((e.clientY - (r.top + r.height / 2)) * strength)
          }
          const onLeave = () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: true })
          }
          el.addEventListener("pointermove", onMove)
          el.addEventListener("pointerleave", onLeave)
          teardown = () => {
            el.removeEventListener("pointermove", onMove)
            el.removeEventListener("pointerleave", onLeave)
            gsap.set(el, { clearProps: "transform" })
          }
        })
        .catch(() => undefined)
    }

    el.addEventListener("pointerenter", arm, { once: true })
    return () => {
      cancelled = true
      el.removeEventListener("pointerenter", arm)
      teardown?.()
    }
  }, [strength])

  return (
    <span ref={ref} className={cn("inline-block will-change-transform", className)}>
      {children}
    </span>
  )
}
