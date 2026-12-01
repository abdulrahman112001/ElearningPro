"use client"

import { useTranslations } from "next-intl"
import { Link2, UserPlus, Users } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"

/** Explains the acquisition model: students arrive through their teacher's own link. */
export function StudentsLinkSection() {
  const t = useTranslations("landing.students")
  const steps = [Link2, UserPlus, Users]

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal y={12} duration={0.6}>
            <span className="eyebrow mb-4">{t("eyebrow")}</span>
          </Reveal>
          <h2 className="mb-4 text-balance text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
            <TextReveal text={t("title")} trigger="scroll" />
          </h2>
          <Reveal y={16} delay={0.15} duration={0.8}>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{t("desc")}</p>
          </Reveal>
        </div>

        <Reveal stagger={0.15} y={20} className="mx-auto mt-10 flex max-w-md items-center justify-between gap-2">
          {steps.map((Icon, i) => (
            <div key={i} data-reveal-item className="flex flex-1 items-center gap-2">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 text-white shadow-glow">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              {i < steps.length - 1 && <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-primary/60 to-primary/10 rtl:bg-gradient-to-l" />}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
