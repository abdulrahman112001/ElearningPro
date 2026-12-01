"use client"

import { useTranslations } from "next-intl"
import { CalendarCheck, ClipboardCheck, ShieldCheck, Users, Video, Wallet, type LucideIcon } from "lucide-react"
import { SectionHeader } from "@/components/home/section-header"
import { Reveal } from "@/components/motion/reveal"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { cn } from "@/lib/utils"

const FEATURES: { key: string; icon: LucideIcon; wide?: boolean; tint: string }[] = [
  { key: "video", icon: ShieldCheck, wide: true, tint: "from-indigo-500 to-violet-600" },
  { key: "live", icon: Video, tint: "from-rose-500 to-orange-500" },
  { key: "exams", icon: ClipboardCheck, tint: "from-emerald-500 to-teal-600" },
  { key: "parents", icon: Users, tint: "from-sky-500 to-blue-600" },
  { key: "payments", icon: Wallet, wide: true, tint: "from-fuchsia-500 to-purple-600" },
  { key: "attendance", icon: CalendarCheck, tint: "from-amber-500 to-orange-600" },
]

/** Bento grid of what the platform actually does. Spotlight follows the cursor on desktop. */
export function FeaturesSection() {
  const t = useTranslations("home.features")

  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container">
        <SectionHeader align="center" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <Reveal stagger={0.08} y={26} className="grid gap-4 md:grid-cols-3 md:gap-5">
          {FEATURES.map(({ key, icon: Icon, wide, tint }) => (
            <div key={key} data-reveal-item className={cn(wide && "md:col-span-2")}>
              <SpotlightCard className="group h-full overflow-hidden rounded-2xl border bg-card p-6 shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-elevated md:p-8">
                <span
                  className={cn(
                    "mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6",
                    tint
                  )}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-lg font-bold md:text-xl">{t(`${key}.title`)}</h3>
                <p className="max-w-md leading-relaxed text-muted-foreground">{t(`${key}.desc`)}</p>
                {/* Decorative corner glow that brightens on hover */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -bottom-16 -end-16 h-44 w-44 rounded-full bg-gradient-to-br opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25",
                    tint
                  )}
                />
              </SpotlightCard>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
