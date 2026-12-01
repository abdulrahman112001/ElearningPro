import { getLocale, getTranslations } from "next-intl/server"
import { SITE_STATS } from "@/lib/site-stats"

/**
 * Numbers under the hero. Shows only figures the owner supplied in
 * lib/site-stats.ts (real numbers or nothing). With none set it renders
 * nothing, so no invented number can ever appear.
 */
export async function NumbersStrip() {
  const t = await getTranslations("landing.stats")
  const locale = await getLocale()
  const format = new Intl.NumberFormat(locale === "en" ? "en-US" : "ar-EG")

  const items = (
    [
      ["centers", SITE_STATS.centers],
      ["students", SITE_STATS.students],
      ["examsGraded", SITE_STATS.examsGraded],
    ] as const
  ).filter((item): item is readonly [typeof item[0], number] => item[1] !== null)

  // TODO(owner): fill lib/site-stats.ts with real numbers; this strip appears automatically.
  if (items.length === 0) return null

  return (
    <section className="border-b bg-secondary/60" aria-label={t("centers")}>
      <dl className="container grid grid-cols-1 gap-6 py-8 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border rtl:sm:divide-x-reverse">
        {items.map(([key, value]) => (
          <div key={key} className="flex flex-col-reverse px-4">
            <dt className="mt-1 text-sm text-muted-foreground">{t(key)}</dt>
            <dd className="text-4xl font-bold tabular-nums text-primary">{format.format(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
