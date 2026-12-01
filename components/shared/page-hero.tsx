import * as React from "react"
import { AuroraBackground } from "@/components/motion/aurora-background"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"
import { cn } from "@/lib/utils"

interface PageHeroProps {
  title: string
  description?: string
  eyebrow?: string
  align?: "start" | "center"
  /** Extra content under the description (search, filters, buttons) */
  children?: React.ReactNode
  className?: string
}

/**
 * Header band for public pages: animated gradient mesh, word-by-word title
 * reveal and a soft rise for the supporting text. One look for the
 * catalogue, instructors, categories and pricing pages.
 */
export function PageHero({ title, description, eyebrow, align = "start", children, className }: PageHeroProps) {
  const center = align === "center"
  return (
    <section className={cn("relative overflow-hidden py-12 md:py-16", className)}>
      <AuroraBackground />
      <div aria-hidden="true" className="bg-grid-brand bg-grid-fade pointer-events-none absolute inset-0 -z-10" />
      <div className="container">
        <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
          {eyebrow && (
            <Reveal y={12} duration={0.6}>
              <span className="eyebrow mb-4">{eyebrow}</span>
            </Reveal>
          )}
          <h1 className="mb-4 text-balance text-3xl font-extrabold leading-snug md:text-5xl">
            <TextReveal text={title} wordClassName="gradient-text" />
          </h1>
          {description && (
            <Reveal y={14} delay={0.25} duration={0.8}>
              <p className="text-base text-muted-foreground md:text-lg">{description}</p>
            </Reveal>
          )}
          {children && (
            <Reveal y={14} delay={0.35} duration={0.8} className="mt-6">
              {children}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
