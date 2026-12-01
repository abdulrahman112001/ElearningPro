"use client"

import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { BookOpen, Star, Users } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SectionHeader } from "@/components/home/section-header"
import { Reveal } from "@/components/motion/reveal"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { getInitials } from "@/lib/utils"
import type { HomeInstructor } from "@/lib/home-data"

export function TopInstructors({ instructors }: { instructors: HomeInstructor[] }) {
  const t = useTranslations()
  const locale = useLocale()
  const numbers = new Intl.NumberFormat(locale === "en" ? "en-US" : "ar-EG")

  if (instructors.length === 0) return null

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          title={t("navigation.instructors")}
          subtitle={t("home.topInstructors.subtitle")}
          action={{ href: "/instructors", label: t("common.seeAll") }}
        />

        <Reveal stagger={0.08} y={26} className="flex flex-wrap justify-center gap-6">
          {instructors.map((instructor) => (
            <div key={instructor.id} data-reveal-item className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
              <Link
                href={`/instructors/${instructor.id}`}
                className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <SpotlightCard
                  tilt={4}
                  className="h-full rounded-2xl border bg-card p-6 text-center shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-elevated"
                >
                  <div className="relative mx-auto mb-4 h-24 w-24">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-50" />
                    <Avatar className="relative h-24 w-24 ring-4 ring-primary/10 transition-transform duration-500 group-hover:scale-105">
                      <AvatarImage src={instructor.image || ""} alt="" />
                      <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl text-white">
                        {getInitials(instructor.name || "")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <h3 className="mb-1 text-lg font-semibold transition-colors group-hover:text-primary">{instructor.name}</h3>
                  <p className="mb-4 line-clamp-1 min-h-5 text-sm text-muted-foreground">{instructor.headline}</p>
                  {instructor.rating > 0 && (
                    <div className="mb-4 flex items-center justify-center gap-1">
                      <Star className="star-filled h-4 w-4 fill-current" aria-hidden="true" />
                      <span className="font-semibold">{instructor.rating.toFixed(1)}</span>
                    </div>
                  )}
                  <div className="flex justify-center gap-6 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1" title={t("home.topInstructors.courses", { count: instructor.courseCount })}>
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      {numbers.format(instructor.courseCount)}
                    </span>
                    <span className="flex items-center gap-1" title={t("home.topInstructors.students", { count: instructor.studentCount })}>
                      <Users className="h-4 w-4" aria-hidden="true" />
                      {numbers.format(instructor.studentCount)}
                    </span>
                  </div>
                </SpotlightCard>
              </Link>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
