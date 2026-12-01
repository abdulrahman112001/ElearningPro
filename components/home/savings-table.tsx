import Image from "next/image"
import { getLocale, getTranslations } from "next-intl/server"
import { Reveal } from "@/components/motion/reveal"
import { COMPARISON, MONTHLY_SAVING_EGP, TEACHER_PLAN } from "@/lib/pricing"
import { PHOTOS } from "@/lib/site-images"

/**
 * "بيوفرلك كام؟": traditional way vs. one subscription. Numbers are editable
 * constants in lib/pricing.ts; only the accountant salary is priced, the
 * other rows are described.
 */
export async function SavingsTable() {
  const t = await getTranslations("landing.savings")
  const locale = await getLocale()
  const n = new Intl.NumberFormat(locale === "en" ? "en-US" : "ar-EG")
  const photo = PHOTOS.teacherDesk

  const rows = [
    { label: t("accountant"), old: t("accountantOld", { amount: n.format(COMPARISON.accountantMonthlyEgp) }), now: t("accountantNew") },
    { label: t("registers"), old: t("registersOld"), now: t("registersNew") },
    { label: t("followup"), old: t("followupOld"), now: t("followupNew") },
  ]

  return (
    <section id="savings" className="scroll-mt-20 py-14 md:py-20">
      <div className="container">
        <div className={photo ? "grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]" : "mx-auto max-w-3xl"}>
          {photo && (
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              sizes="(min-width: 1024px) 420px, 100vw"
              loading="lazy"
              className="h-auto w-full rounded-2xl object-cover"
              style={{ aspectRatio: photo.ratio }}
            />
          )}

          <Reveal y={14} duration={0.6}>
            <p className="eyebrow mb-3">{t("eyebrow")}</p>
            <h2 className="mb-3 text-balance text-2xl font-bold text-primary sm:text-3xl md:text-4xl">{t("title")}</h2>
            <p className="mb-6 text-muted-foreground md:text-lg">{t("desc")}</p>

            <div className="overflow-hidden rounded-xl border bg-card">
              <table className="w-full border-collapse text-start text-sm sm:text-base">
                <thead>
                  <tr className="border-b bg-secondary/60 text-start">
                    <th scope="col" className="px-3 py-3 text-start font-semibold sm:px-4">{t("colItem")}</th>
                    <th scope="col" className="px-3 py-3 text-start font-semibold text-muted-foreground sm:px-4">{t("colOld")}</th>
                    <th scope="col" className="bg-primary px-3 py-3 text-start font-semibold text-primary-foreground sm:px-4">{t("colNew")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label} className="border-b align-top">
                      <th scope="row" className="px-3 py-3 text-start font-semibold sm:px-4">{r.label}</th>
                      <td className="px-3 py-3 text-muted-foreground sm:px-4">{r.old}</td>
                      <td className="bg-primary/5 px-3 py-3 font-medium sm:px-4">{r.now}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="align-top">
                    <th scope="row" className="px-3 py-4 text-start text-base font-bold sm:px-4">{t("total")}</th>
                    <td className="px-3 py-4 text-base font-bold text-muted-foreground line-through decoration-destructive/50 sm:px-4">
                      {t("totalOld", { amount: n.format(COMPARISON.accountantMonthlyEgp) })}
                    </td>
                    <td className="bg-primary/10 px-3 py-4 text-lg font-bold text-primary sm:px-4">
                      {t("totalNew", { price: n.format(TEACHER_PLAN.priceEgp) })}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <p className="mt-5 inline-block rounded-lg bg-warm px-4 py-2 font-bold text-warm-foreground">
              {t("saving", { saving: n.format(MONTHLY_SAVING_EGP) })}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{t("note", { amount: n.format(COMPARISON.accountantMonthlyEgp) })}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
