import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { Button } from "@/components/ui/button"
import { ResponsiveShot } from "@/components/marketing/responsive-shot"
import { PHOTOS, SCREENSHOTS } from "@/lib/site-images"
import { TEACHER_PLAN } from "@/lib/pricing"
import { whatsappUrl } from "@/lib/site-config"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.06-1.33A9.9 9.9 0 1 0 12.04 2Zm5.8 14.03c-.25.7-1.45 1.34-2 1.4-.5.05-1.13.07-1.82-.12a16.6 16.6 0 0 1-1.65-.61c-2.9-1.25-4.78-4.17-4.92-4.36-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.3.58-.37.78-.37h.56c.18 0 .43-.07.67.51.25.6.84 2.07.91 2.22.07.15.12.32.02.51-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.15 1.02 2.12 1.34 2.42 1.49.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
    </svg>
  )
}

/**
 * Hero: the approved headline, "request a demo" as the primary action and
 * WhatsApp as the secondary one. The visual is a documentary photo once one
 * is supplied (lib/site-images.ts), otherwise the real teacher dashboard.
 */
export async function HeroSection() {
  const t = await getTranslations("landing.hero")
  const photo = PHOTOS.classroom

  return (
    <section className="border-b">
      <div className="container grid gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <p className="eyebrow mb-5">{t("badge")}</p>

          {/* Exact approved headline: main clause large, what it covers beneath */}
          <h1>
            <span className="block text-balance text-[2rem] font-bold leading-[1.25] text-primary sm:text-5xl lg:text-[3.4rem]">
              {t("titleMain")}
            </span>
            <span className="mt-4 block text-balance text-lg font-semibold leading-snug text-foreground/80 sm:text-2xl">
              {t("titleSub")}
            </span>
          </h1>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl" variant="warm" className="w-full sm:w-auto">
              <a href="#demo">{t("ctaDemo")}</a>
            </Button>
            <Button asChild size="xl" variant="outline" className="w-full border-primary/30 text-primary sm:w-auto">
              <a href={whatsappUrl(t("whatsappMessage"))} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="!size-5" />
                {t("ctaWhatsapp")}
              </a>
            </Button>
          </div>
          <p className="mt-4 text-sm font-medium text-muted-foreground">{t("trialNote", { days: TEACHER_PLAN.trialDays })}</p>
        </div>

        <div>
          {photo ? (
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full rounded-2xl object-cover"
              style={{ aspectRatio: photo.ratio }}
            />
          ) : (
            <ResponsiveShot shot={SCREENSHOTS.teacherDashboard} priority />
          )}
        </div>
      </div>
    </section>
  )
}
