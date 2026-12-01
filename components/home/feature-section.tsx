"use client"

import { Check } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"
import { cn } from "@/lib/utils"

interface FeatureSectionProps {
  id: string
  eyebrow: string
  title: string
  description: string
  bullets: string[]
  visual: React.ReactNode
  /** Extra content under the bullets (e.g. the demo video slot) */
  extra?: React.ReactNode
  /** Put the visual on the other side on wide screens */
  flip?: boolean
  /** Alternate background band */
  tinted?: boolean
}

/** One landing block: copy on one side, product mock-up on the other. */
export function FeatureSection({ id, eyebrow, title, description, bullets, visual, extra, flip, tinted }: FeatureSectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-16 md:py-24", tinted && "bg-muted/30")}>
      <div className="container">
        <div className={cn("grid items-center gap-10 lg:grid-cols-2 lg:gap-16", flip && "lg:[&>*:first-child]:order-2")}>
          <div>
            <Reveal y={12} duration={0.6}>
              <span className="eyebrow mb-4">{eyebrow}</span>
            </Reveal>
            <h2 className="mb-4 text-balance text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
              <TextReveal text={title} trigger="scroll" />
            </h2>
            <Reveal y={16} delay={0.15} duration={0.8}>
              <p className="mb-6 text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
              <ul className="space-y-3">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-medium">{b}</span>
                  </li>
                ))}
              </ul>
              {extra && <div className="mt-8">{extra}</div>}
            </Reveal>
          </div>

          <Reveal y={36} delay={0.1} duration={1} className="relative">
            <div aria-hidden="true" className="absolute inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-fuchsia-500/15 blur-2xl" />
            {visual}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
