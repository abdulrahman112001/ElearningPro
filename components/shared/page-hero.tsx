import * as React from "react"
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
    <section className={cn("border-b bg-secondary/50 py-12 md:py-16", className)}>
      <div className="container">
        <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
          {eyebrow && (
            <p className="eyebrow mb-4">{eyebrow}</p>
          )}
          <h1 className="mb-4 text-balance text-3xl font-extrabold leading-snug md:text-5xl">
            <span className="text-primary">{title}</span>
          </h1>
          {description && (
            <p className="text-base text-muted-foreground md:text-lg">{description}</p>
          )}
          {children && (
            <div className="mt-6">{children}</div>
          )}
        </div>
      </div>
    </section>
  )
}
