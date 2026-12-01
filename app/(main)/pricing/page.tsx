import { Metadata } from "next"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import { Check, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/shared/page-hero"
import { Reveal } from "@/components/motion/reveal"
import { TEACHER_PLAN } from "@/lib/pricing"
import { whatsappUrl } from "@/lib/site-config"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("teacherPricing")
  return {
    title: t("title"),
    description: t("description"),
  }
}

/**
 * Presentation only: one monthly subscription per teacher, by student count,
 * with a free trial. No per-course prices. Values come from lib/pricing.ts.
 */
export default async function PricingPage() {
  const t = await getTranslations("teacherPricing")
  const { priceEgp, maxStudents, trialDays } = TEACHER_PLAN
  const price = new Intl.NumberFormat("en-US").format(priceEgp)

  const features = [t("f1"), t("f2"), t("f3"), t("f4"), t("f5"), t("f6")]
  const faqs = [1, 2, 3, 4].map((n) => ({
    q: t(`q${n}`),
    a: t(`a${n}`, { days: trialDays }),
  }))

  return (
    <div className="min-h-screen">
      <PageHero align="center" title={t("title")} description={t("description")} />

      <div className="container px-4 pb-16 pt-4">
        <Reveal y={30} className="mx-auto max-w-lg">
          <div className="relative overflow-hidden rounded-3xl border-2 border-primary bg-card p-8 shadow-glow-lg">
            <span className="absolute inset-x-0 top-0 bg-primary py-1.5 text-center text-sm font-semibold text-primary-foreground">
              {t("trial", { days: trialDays })}
            </span>

            <div className="mt-8 text-center">
              <h2 className="text-xl font-bold">{t("planName")}</h2>
              <p className="mt-1 text-muted-foreground">{t("upTo", { count: maxStudents })}</p>

              <p className="mt-6 flex items-baseline justify-center gap-2">
                <span className="text-6xl font-extrabold tabular-nums">{price}</span>
                <span className="text-muted-foreground">{t("perMonth")}</span>
              </p>
            </div>

            <p className="mt-8 mb-3 text-sm font-semibold text-muted-foreground">{t("featuresTitle")}</p>
            <ul className="space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Button asChild size="xl" variant="gradient" className="mt-8 w-full">
              <Link href="/register?role=instructor">{t("startTrial")}</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal y={24} className="mx-auto mt-8 max-w-lg">
          <div className="rounded-2xl border bg-muted/40 p-6 text-center">
            <h3 className="font-bold">{t("moreTitle", { count: maxStudents })}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("moreDesc")}</p>
            <Button asChild variant="outline" size="lg" className="mt-4">
              <a href={whatsappUrl(t("whatsappMessage"))} target="_blank" rel="noopener noreferrer">
                {t("moreCta")}
              </a>
            </Button>
          </div>
        </Reveal>

        <section className="mx-auto mt-16 max-w-3xl" aria-labelledby="pricing-faq">
          <h2 id="pricing-faq" className="mb-8 text-center text-3xl font-bold">
            {t("faqTitle")}
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border bg-card p-5 shadow-soft open:shadow-elevated">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
