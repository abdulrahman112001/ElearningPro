import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { ResponsiveShot } from "@/components/marketing/responsive-shot"
import { PHOTOS, SCREENSHOTS } from "@/lib/site-images"

/** Explains the acquisition model: students arrive through their teacher's own link. */
export async function StudentsLinkSection() {
  const t = await getTranslations("landing.students")
  const photo = PHOTOS.studentsOutside

  return (
    <section id="students" className="scroll-mt-20 py-14 md:py-20">
      <div className="container">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow mb-3">{t("eyebrow")}</p>
            <h2 className="mb-4 text-balance text-2xl font-bold text-primary sm:text-3xl md:text-4xl">{t("title")}</h2>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{t("desc")}</p>
          </div>

          {photo ? (
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              sizes="(min-width: 1024px) 560px, 100vw"
              loading="lazy"
              className="h-auto w-full rounded-2xl object-cover"
              style={{ aspectRatio: photo.ratio }}
            />
          ) : (
            <ResponsiveShot shot={SCREENSHOTS.studentDashboard} />
          )}
        </div>
      </div>
    </section>
  )
}
