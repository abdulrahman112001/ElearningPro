"use client"

import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { ArrowUpRight, Layers } from "lucide-react"
import { SectionHeader } from "@/components/home/section-header"
import { Reveal } from "@/components/motion/reveal"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import type { HomeCategory } from "@/lib/home-data"

// Tile tints, picked by position so neighbouring categories never match.
const TINTS = [
  "from-indigo-500/15 to-violet-500/10 text-indigo-600 dark:text-indigo-300",
  "from-cyan-500/15 to-teal-500/10 text-teal-600 dark:text-teal-300",
  "from-rose-500/15 to-orange-500/10 text-rose-600 dark:text-rose-300",
  "from-emerald-500/15 to-lime-500/10 text-emerald-600 dark:text-emerald-300",
]

/** Category.icon is free text: show it when it is an emoji, otherwise fall back to an icon. */
function isEmoji(value: string | null): value is string {
  return !!value && value.length <= 8 && /[^\u0000-\u007F]/.test(value)
}

export function CategoriesSection({ categories }: { categories: HomeCategory[] }) {
  const t = useTranslations()
  const isEn = useLocale() === "en"

  if (categories.length === 0) return null

  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container">
        <SectionHeader
          eyebrow={t("navigation.categories")}
          title={t("filter.allCategories")}
          subtitle={t("home.categories.subtitle")}
          action={{ href: "/categories", label: t("common.seeAll") }}
        />

        <Reveal stagger={0.06} y={20} className="flex flex-wrap justify-center gap-5">
          {categories.map((category, index) => (
            <div key={category.id} data-reveal-item className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]">
              <Link
                href={`/courses?category=${category.id}`}
                className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <SpotlightCard className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-soft transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elevated">
                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${TINTS[index % TINTS.length]}`}
                  >
                    {isEmoji(category.icon) ? category.icon : <Layers className="h-6 w-6" aria-hidden="true" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold transition-colors group-hover:text-primary">
                      {isEn ? category.nameEn || category.nameAr : category.nameAr || category.nameEn}
                    </span>
                    <span className="text-sm text-muted-foreground">{t("home.categories.count", { count: category.courseCount })}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-primary rtl:-scale-x-100 rtl:group-hover:translate-x-0" aria-hidden="true" />
                </SpotlightCard>
              </Link>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
