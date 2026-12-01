"use client"

import { useTranslations } from "next-intl"
import { Play } from "lucide-react"
import { PARENT_REPORT_VIDEO_URL } from "@/lib/site-config"

/**
 * 30-second demo of the weekly parent report. Plays the video configured in
 * NEXT_PUBLIC_PARENT_REPORT_VIDEO_URL; until then it is a labelled empty slot.
 */
export function ParentReportVideoSlot() {
  const t = useTranslations("landing.parents")

  if (PARENT_REPORT_VIDEO_URL) {
    return (
      <figure>
        <video
          className="aspect-video w-full rounded-2xl border bg-black shadow-elevated"
          src={PARENT_REPORT_VIDEO_URL}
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
    <div
      role="img"
      aria-label={t("videoSoon")}
      className="relative flex aspect-video w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-primary/40 bg-gradient-to-br from-primary/10 via-card to-violet-500/10"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow">
        <Play className="h-6 w-6 translate-x-px fill-current rtl:-translate-x-px" aria-hidden="true" />
      </span>
      <p className="text-sm font-semibold">{t("videoCaption")}</p>
      <p className="text-xs text-muted-foreground">{t("videoSoon")}</p>
    </div>
  )
}
