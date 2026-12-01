"use client"

import { useEffect, useRef } from "react"
import { useTranslations } from "next-intl"
import { BookOpenCheck, GraduationCap, UserPlus } from "lucide-react"
import { SectionHeader } from "@/components/home/section-header"
import { Reveal } from "@/components/motion/reveal"
import { DESKTOP_QUERY, loadGsap } from "@/lib/motion"

const STEPS = [
  { icon: UserPlus, key: "step1" },
  { icon: BookOpenCheck, key: "step2" },
  { icon: GraduationCap, key: "step3" },
] as const

/** Three steps joined by a line that draws itself as the section scrolls past (desktop). */
export function HowItWorks() {
  const t = useTranslations("home.how")
  const lineRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const line = lineRef.current
    const section = sectionRef.current
    if (!line || !section) return

    let cancelled = false
    let mm: { revert: () => void } | undefined

    loadGsap()
      .then(({ gsap }) => {
        if (cancelled) return
        const matcher = gsap.matchMedia()
        matcher.add(`${DESKTOP_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: section, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
            }
          )
        })
        mm = matcher
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
      mm?.revert()
    }
  }, [])

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader align="center" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <div ref={sectionRef} className="relative">
          {/* Connector: sits behind the numbered nodes, centred on them */}
          <div aria-hidden="true" className="absolute inset-x-[16.66%] top-7 hidden h-px bg-border md:block">
            <div ref={lineRef} className="h-full origin-left bg-gradient-to-r from-indigo-500 to-violet-500 rtl:origin-right rtl:bg-gradient-to-l" />
          </div>

          <Reveal stagger={0.18} y={30} className="grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map(({ icon: Icon, key }, index) => (
              <div key={key} data-reveal-item className="relative flex flex-col items-center text-center">
                <span className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 text-white shadow-glow ring-8 ring-background">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                  <span className="absolute -end-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-background text-xs font-bold text-primary shadow-soft ring-1 ring-border">
                    {index + 1}
                  </span>
                </span>
                <h3 className="mb-2 text-lg font-bold">{t(`${key}Title`)}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{t(`${key}Desc`)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
