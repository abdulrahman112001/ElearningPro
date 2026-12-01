import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"

interface SectionHeaderAction {
  href: string
  label: string
}

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "start" | "center"
  action?: SectionHeaderAction
}

/**
 * Consistent section heading used across every homepage block:
 * eyebrow (optional) -> title -> subtitle, with an optional
 * "see all" action aligned to the opposite side on wide screens.
 * The title reveals word by word as it scrolls into view.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "start",
  action,
}: SectionHeaderProps) {
  const isCenter = align === "center"

  return (
    <div
      className={`mb-10 flex flex-col gap-4 md:mb-12 ${
        isCenter
          ? "items-center text-center"
          : "text-center md:flex-row md:items-end md:justify-between md:text-start"
      }`}
    >
      <div className={isCenter ? "max-w-2xl" : ""}>
        {eyebrow && (
          <Reveal y={12} duration={0.6}>
            <span className="eyebrow mb-3">{eyebrow}</span>
          </Reveal>
        )}
        <TextReveal
          as="h2"
          trigger="scroll"
          text={title}
          className="mt-3 text-balance text-2xl font-bold leading-snug sm:text-3xl md:text-4xl"
        />
        {subtitle && (
          <Reveal y={14} delay={0.15} duration={0.7}>
            <p className="mt-2 text-muted-foreground md:text-lg">{subtitle}</p>
          </Reveal>
        )}
      </div>

      {action && !isCenter && (
        <Reveal y={10} delay={0.2} duration={0.6}>
          <Button variant="outline" size="sm" className="group shrink-0" asChild>
            <Link href={action.href}>
              {action.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </Button>
        </Reveal>
      )}
    </div>
  )
}
