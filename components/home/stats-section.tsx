"use client"

import { useLocale, useTranslations } from "next-intl"
import { Award, BookOpen, GraduationCap, Users } from "lucide-react"
import { Counter } from "@/components/motion/counter"
import { Reveal } from "@/components/motion/reveal"

export interface HomeStats {
  students: number
  courses: number
  instructors: number
  certificates: number
}

/** Live platform numbers. A stat that is still zero is simply not shown. */
export function StatsSection({ stats }: { stats: HomeStats }) {
  const t = useTranslations("hero.stats")
  const locale = useLocale()

  const items = [
    { icon: BookOpen, value: stats.courses, key: "courses" },
    { icon: Users, value: stats.students, key: "students" },
    { icon: GraduationCap, value: stats.instructors, key: "instructors" },
    { icon: Award, value: stats.certificates, key: "certificates" },
  ].filter((s) => s.value > 0)

  if (items.length === 0) return null

  return (
    <section className="relative z-10 -mt-4 pb-4 md:-mt-8">
      <div className="container">
        <Reveal
          stagger={0.1}
          y={20}
          className="glass-card grid grid-cols-2 gap-y-6 rounded-3xl p-6 shadow-elevated md:p-8 lg:grid-cols-4 lg:divide-x lg:divide-border/60 rtl:lg:divide-x-reverse"
        >
          {items.map((stat) => (
            <div key={stat.key} data-reveal-item className="flex flex-col items-center gap-3 px-4 text-center max-lg:odd:last:col-span-2">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 shadow-glow">
                <stat.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </span>
              <div>
                <p className="text-3xl font-extrabold tabular-nums md:text-4xl">
                  <Counter value={stat.value} locale={locale} />
                </p>
                <p className="text-sm text-muted-foreground">{t(stat.key)}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
