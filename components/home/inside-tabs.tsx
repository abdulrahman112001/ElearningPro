"use client"

import { useId, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { ResponsiveShot } from "@/components/marketing/responsive-shot"
import { SCREENSHOTS } from "@/lib/site-images"
import { cn } from "@/lib/utils"

const TABS = [
  { key: "teacher", image: SCREENSHOTS.teacherDashboard },
  { key: "parent", image: SCREENSHOTS.parentDashboard },
  { key: "student", image: SCREENSHOTS.studentDashboard },
] as const

type TabKey = (typeof TABS)[number]["key"]

/**
 * "شوفها من جوه": the teacher, parent and student screens as tabs. All three
 * images are in the page (the hidden ones are lazy, so they cost nothing until
 * opened) and the frame keeps one aspect ratio, so switching never shifts the layout.
 * Keyboard: arrow keys move between tabs.
 */
export function InsideTabs() {
  const t = useTranslations("landing.inside")
  const [active, setActive] = useState<TabKey>("teacher")
  const id = useId()
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
    e.preventDefault()
    // In RTL, ArrowLeft goes to the next tab
    const rtl = document.documentElement.dir === "rtl"
    const delta = (e.key === "ArrowRight") === !rtl ? 1 : -1
    const next = TABS[(index + delta + TABS.length) % TABS.length].key
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <section id="inside" className="scroll-mt-20 border-y bg-secondary/50 py-14 md:py-20">
      <div className="container">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="eyebrow mb-3 justify-center">{t("eyebrow")}</p>
          <h2 className="mb-3 text-balance text-2xl font-bold text-primary sm:text-3xl md:text-4xl">{t("title")}</h2>
          <p className="text-muted-foreground md:text-lg">{t("desc")}</p>
        </div>

        <div role="tablist" aria-label={t("tabsLabel")} className="mx-auto mb-6 flex w-full max-w-md rounded-xl border bg-card p-1">
          {TABS.map((tab, i) => {
            const selected = active === tab.key
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  refs.current[tab.key] = el
                }}
                role="tab"
                id={`${id}-tab-${tab.key}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${tab.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.key)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "min-h-11 flex-1 rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-base",
                  selected ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {t(tab.key)}
              </button>
            )
          })}
        </div>

        <div className="mx-auto max-w-4xl">
          {TABS.map((tab) => (
            <div
              key={tab.key}
              role="tabpanel"
              id={`${id}-panel-${tab.key}`}
              aria-labelledby={`${id}-tab-${tab.key}`}
              hidden={active !== tab.key}
            >
              <ResponsiveShot shot={tab.image} />
              <p className="mt-4 text-center text-muted-foreground">{t(`${tab.key}Caption`)}</p>
            </div>
          ))}
          <p className="mt-2 text-center text-xs text-muted-foreground">{t("demoNote")}</p>
        </div>
      </div>
    </section>
  )
}
