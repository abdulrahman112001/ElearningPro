"use client"

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion"

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  /** Max tilt in degrees. 0 disables the 3D tilt and keeps only the glow. */
  tilt?: number
}

/**
 * Card with a cursor-following spotlight and an optional subtle 3D tilt.
 *
 * Pure DOM + CSS variables (no GSAP, no React state), so it costs nothing
 * until the pointer moves, and it is inert on touch and reduced-motion
 * setups. The glow itself is painted by `.spotlight-card::before`.
 */
export function SpotlightCard({ children, className, tilt = 0, ...rest }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !hasFinePointer()) return

    let frame = 0
    let pending: PointerEvent | null = null

    const apply = () => {
      frame = 0
      const e = pending
      if (!e) return
      const r = el.getBoundingClientRect()
      const px = e.clientX - r.left
      const py = e.clientY - r.top
      el.style.setProperty("--mx", `${px}px`)
      el.style.setProperty("--my", `${py}px`)
      if (tilt > 0) {
        const nx = px / r.width - 0.5
        const ny = py / r.height - 0.5
        el.style.setProperty("--ry", `${(nx * tilt * 2).toFixed(2)}deg`)
        el.style.setProperty("--rx", `${(-ny * tilt * 2).toFixed(2)}deg`)
      }
    }

    const onMove = (e: PointerEvent) => {
      pending = e
      if (!frame) frame = requestAnimationFrame(apply)
    }
    const onLeave = () => {
      pending = null
      if (tilt > 0) {
        el.style.setProperty("--rx", "0deg")
        el.style.setProperty("--ry", "0deg")
      }
    }

    el.addEventListener("pointermove", onMove)
    el.addEventListener("pointerleave", onLeave)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerleave", onLeave)
    }
  }, [tilt])

  return (
    <div
      ref={ref}
      className={cn("spotlight-card", tilt > 0 && "spotlight-tilt", className)}
      {...rest}
    >
      {children}
    </div>
  )
}
