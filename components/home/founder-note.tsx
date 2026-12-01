import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { TEACHER_PLAN } from "@/lib/pricing"
import { FOUNDER } from "@/lib/site-config"

/**
 * Short first-person note from the founder. Local trust is personal, so the
 * text is in the first person; the photo and the signature appear only when
 * FOUNDER is filled in (lib/site-config.ts), never as a placeholder.
 */
export async function FounderNote() {
  const t = await getTranslations("landing.founder")

  return (
    <section id="founder" className="scroll-mt-20 border-t bg-secondary/50 py-14 md:py-20">
      <div className="container">
        <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
          {/* TODO(owner): add FOUNDER.photo in lib/site-config.ts (real photo, 4:5) */}
          {FOUNDER.photo && (
            <Image
              src={FOUNDER.photo.src}
              alt={FOUNDER.photo.alt}
              width={320}
              height={400}
              sizes="(min-width: 768px) 240px, 60vw"
              loading="lazy"
              className="mx-auto h-auto w-44 rounded-2xl object-cover md:w-60"
            />
          )}

          <figure className={FOUNDER.photo ? "" : "md:col-span-2"}>
            <p className="eyebrow mb-3">{t("eyebrow")}</p>
            <h2 className="mb-4 text-balance text-2xl font-bold text-primary sm:text-3xl">{t("title")}</h2>
            <blockquote className="text-lg leading-loose md:text-xl">{t("body", { days: TEACHER_PLAN.trialDays })}</blockquote>
            {/* TODO(owner): set FOUNDER.name / FOUNDER.role to show the signature */}
            {FOUNDER.name && (
              <figcaption className="mt-6 font-bold">
                {FOUNDER.name}
                {FOUNDER.role && <span className="font-normal text-muted-foreground">، {FOUNDER.role}</span>}
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  )
}
