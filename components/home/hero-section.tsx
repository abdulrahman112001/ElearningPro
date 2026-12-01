"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { ArrowRight, ListChecks, Play, Search, ShieldCheck, Sparkles, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AuroraBackground } from "@/components/motion/aurora-background"
import { Magnetic } from "@/components/motion/magnetic"
import { Parallax } from "@/components/motion/parallax"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"
import { CourseCover } from "@/components/courses/course-cover"
import type { CourseCardData } from "@/components/courses/course-card"

// Canvas effect: separate chunk, desktop only (the component also checks at runtime).
const Particles = dynamic(() => import("@/components/motion/particles").then((m) => m.Particles), { ssr: false })

export function HeroSection({ course }: { course: CourseCardData | null }) {
  const t = useTranslations()
  const isEn = useLocale() === "en"

  const courseTitle = course ? (isEn ? course.titleEn || course.titleAr : course.titleAr || course.titleEn) : null

  const chips = [
    { icon: ShieldCheck, label: t("home.heroChips.video") },
    { icon: Users, label: t("home.heroChips.parents") },
    { icon: ListChecks, label: t("home.heroChips.exams") },
  ]

  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      <AuroraBackground />
      <div aria-hidden="true" className="bg-grid-brand bg-grid-fade pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden lg:block">
        <Particles />
      </div>

      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <div className="text-center lg:text-start">
            <Reveal y={16} duration={0.7}>
              <div className="eyebrow mx-auto mb-6 lg:mx-0">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{t("hero.badge")}</span>
              </div>
            </Reveal>

            <h1 className="mb-6 text-balance text-4xl font-extrabold leading-[1.25] md:text-5xl lg:text-6xl">
              <TextReveal text={t("hero.title")} wordClassName="gradient-text" delay={0.1} />
            </h1>

            <Reveal y={18} delay={0.45} duration={0.8}>
              <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl lg:mx-0">
                {t("hero.subtitle")}
              </p>

              {/* A real GET form: works without JS and feeds the catalogue's ?search= filter */}
              <form action="/courses" method="get" role="search" className="mx-auto mb-8 flex max-w-xl flex-col gap-3 sm:flex-row lg:mx-0">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute start-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                  <Input
                    name="search"
                    type="search"
                    aria-label={t("common.search")}
                    placeholder={t("hero.searchPlaceholder")}
                    className="h-12 rounded-xl bg-card/90 ps-10 text-base shadow-soft backdrop-blur"
                  />
                </div>
                <Button type="submit" size="lg" className="h-12 rounded-xl">
                  {t("common.search")}
                </Button>
              </form>

              <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                <Magnetic>
                  <Button size="xl" variant="gradient" className="shadow-glow-lg" asChild>
                    <Link href="/courses">
                      {t("hero.exploreCoures")}
                      <ArrowRight className="h-5 w-5 rtl:rotate-180" />
                    </Link>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button size="xl" variant="outline" className="bg-card/70 backdrop-blur" asChild>
                    <Link href="/register">
                      <Play className="h-5 w-5" />
                      {t("hero.startLearning")}
                    </Link>
                  </Button>
                </Magnetic>
              </div>

              {/* What the platform really offers (no invented numbers) */}
              <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-muted-foreground lg:justify-start">
                {chips.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Visual: product preview with floating feature chips (desktop) */}
          <Reveal y={36} delay={0.3} duration={1.1} className="relative hidden lg:block">
            <div className="relative mx-auto max-w-lg">
              <div aria-hidden="true" className="absolute inset-4 rotate-3 rounded-[2rem] bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-fuchsia-500/20 blur-xl" />

              <div className="animate-float-slow glass-card relative overflow-hidden rounded-[1.75rem] p-4 shadow-glow-lg">
                <div className="relative overflow-hidden rounded-2xl">
                  <CourseCover
                    seed={course?.slug ?? "edu"}
                    thumbnail={course?.thumbnail}
                    alt={courseTitle ?? ""}
                    sizes="512px"
                    priority
                    className="aspect-[16/10]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary shadow-floating backdrop-blur">
                      <Play className="h-7 w-7 translate-x-px fill-current rtl:-translate-x-px" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <div className="space-y-3 px-1 pb-1 pt-4">
                  {courseTitle ? (
                    <p className="line-clamp-1 text-base font-semibold">{courseTitle}</p>
                  ) : (
                    <div className="h-4 w-2/3 rounded-full bg-muted" />
                  )}
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
                  </div>
                </div>
              </div>

              {chips.map(({ icon: Icon, label }, i) => {
                const spots = [
                  "-start-10 top-[14%]",
                  "-end-8 top-[46%]",
                  "end-8 -bottom-9",
                ]
                return (
                  <Parallax key={label} distance={i === 1 ? 90 : 50} className={`absolute ${spots[i]}`}>
                    <div className={i % 2 ? "animate-float" : "animate-float-slow"}>
                      <div className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3 shadow-elevated">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="pe-1 text-sm font-semibold">{label}</span>
                      </div>
                    </div>
                  </Parallax>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
