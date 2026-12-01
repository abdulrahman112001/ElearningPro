import { Check } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

interface FeatureSectionProps {
  id: string
  eyebrow: string
  title: string
  description: string
  bullets: string[]
  /** Real screenshot, phone shot or photo */
  visual: React.ReactNode
  /** Extra content under the bullets (e.g. the demo video slot) */
  extra?: React.ReactNode
  /** Put the visual on the other side on wide screens */
  flip?: boolean
  /** Sand-coloured band for rhythm */
  tinted?: boolean
}

/**
 * One landing block: copy on one side, the real product on the other.
 * Mobile order is always copy first, then the visual.
 */
export function FeatureSection({ id, eyebrow, title, description, bullets, visual, extra, flip, tinted }: FeatureSectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-14 md:py-20", tinted && "border-y bg-secondary/50")}>
      <div className="container">
        <div className={cn("grid items-center gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12", flip && "lg:grid-cols-[1.3fr_1fr] lg:[&>*:first-child]:order-2")}>
          <Reveal y={14} duration={0.6}>
            <p className="eyebrow mb-3">{eyebrow}</p>
            <h2 className="mb-4 text-balance text-2xl font-bold text-primary sm:text-3xl md:text-4xl">{title}</h2>
            <p className="mb-6 text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
            <ul className="divide-y">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 py-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="font-medium">{b}</span>
                </li>
              ))}
            </ul>
            {extra && <div className="mt-8">{extra}</div>}
          </Reveal>

          <Reveal y={14} duration={0.6} delay={0.08}>
            {visual}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
