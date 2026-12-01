import { getTranslations } from "next-intl/server"

/** Three short, direct answers to the questions a center owner asks before deciding. */
export async function ObjectionsSection() {
  const t = await getTranslations("landing.objections")
  const items = [1, 2, 3].map((n) => ({ q: t(`q${n}`), a: t(`a${n}`) }))

  return (
    <section id="faq" className="scroll-mt-20 py-14 md:py-20">
      <div className="container">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow mb-3">{t("eyebrow")}</p>
          <h2 className="text-balance text-2xl font-bold text-primary sm:text-3xl md:text-4xl">{t("title")}</h2>
        </div>

        <dl className="grid gap-8 md:grid-cols-3 md:gap-10">
          {items.map((item) => (
            <div key={item.q} className="border-t-2 border-warm pt-4">
              <dt className="text-lg font-bold">{item.q}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
