import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { Play } from "lucide-react"
import { PARENT_REPORT_VIDEO_URL } from "@/lib/site-config"
import { PHOTOS } from "@/lib/site-images"

/**
 * 30-second demo of the weekly parent report. Plays the video set in
 * NEXT_PUBLIC_PARENT_REPORT_VIDEO_URL; until then it is a clearly labelled
 * empty slot (with the parent photo as poster when one exists).
 * TODO(owner): record the 30-second video and set the env variable.
 */
export async function ParentReportVideoSlot() {
  const t = await getTranslations("landing.parents")
  const poster = PHOTOS.parentWhatsapp

  if (PARENT_REPORT_VIDEO_URL) {
    return (
      <figure>
        <video
          className="aspect-video w-full rounded-xl border bg-black"
          src={PARENT_REPORT_VIDEO_URL}
          poster={poster?.src}
          controls
          playsInline
          preload="none"
          aria-label={t("videoCaption")}
        />
        <figcaption className="mt-2 text-sm text-muted-foreground">{t("videoCaption")}</figcaption>
      </figure>
    )
  }

  return (
    <div role="img" aria-label={t("videoSoon")} className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border bg-secondary">
      {poster && <Image src={poster.src} alt="" fill sizes="(min-width: 1024px) 520px, 100vw" loading="lazy" className="object-cover opacity-60" />}
      <div className="relative flex flex-col items-center gap-3 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Play className="h-6 w-6 translate-x-px fill-current rtl:-translate-x-px" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold">{t("videoCaption")}</p>
        <p className="text-xs text-muted-foreground">{t("videoSoon")}</p>
      </div>
    </div>
  )
}
