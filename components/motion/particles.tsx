"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { hasFinePointer, isDesktopViewport, prefersReducedMotion } from "@/lib/motion"

interface ParticlesProps {
  className?: string
  /** Upper bound; the real count scales with the canvas area. */
  maxParticles?: number
}

type Dot = { x: number; y: number; vx: number; vy: number; r: number }

/**
 * Lightweight canvas particle network for hero backdrops.
 *
 * Guard rails: desktop + mouse + motion-friendly only, DPR capped at 1.5,
 * paused while off-screen or in a background tab, and torn down on unmount.
 */
export function Particles({ className, maxParticles = 46 }: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion() || !hasFinePointer() || !isDesktopViewport()) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let dots: Dot[] = []
    let raf = 0
    let visible = true
    let color = "99 102 241"

    const readColor = () => {
      const primary = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()
      // "243 75% 59%" -> usable in hsl(... / alpha)
      if (primary) color = primary
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(maxParticles, Math.round((width * height) / 22000))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 1 + Math.random() * 1.6,
      }))
    }

    const LINK = 130
    const draw = () => {
      raf = 0
      if (!visible || document.hidden) return
      ctx.clearRect(0, 0, width, height)
      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0 || d.x > width) d.vx *= -1
        if (d.y < 0 || d.y > height) d.vy *= -1
      }
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i]
        ctx.fillStyle = `hsl(${color} / 0.55)`
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = dx * dx + dy * dy
          if (dist < LINK * LINK) {
            ctx.strokeStyle = `hsl(${color} / ${(0.15 * (1 - Math.sqrt(dist) / LINK)).toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }

    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw)
    }

    readColor()
    resize()
    start()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    io.observe(canvas)

    const ro = new ResizeObserver(() => resize())
    ro.observe(canvas)
    // Re-read the brand colour when the theme class on <html> changes.
    const mo = new MutationObserver(readColor)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    document.addEventListener("visibilitychange", start)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      mo.disconnect()
      document.removeEventListener("visibilitychange", start)
    }
  }, [maxParticles])

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />
}
