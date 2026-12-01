"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { ArrowLeft, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AuroraBackground } from "@/components/motion/aurora-background"

export default function NotFound() {
  const t = useTranslations("errors")
  const tNav = useTranslations("navigation")
  const router = useRouter()

  return (
    <div className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-16">
      <AuroraBackground />
      <div className="page-enter flex max-w-md flex-col items-center gap-5 text-center">
        <div className="animate-float-slow relative">
          <span className="gradient-text select-none text-8xl font-extrabold leading-none tracking-normal sm:text-9xl" aria-hidden="true">
            404
          </span>
          <span className="glass-card absolute -bottom-3 -end-3 flex h-14 w-14 items-center justify-center rounded-2xl shadow-elevated">
            <Compass className="h-7 w-7 text-primary" aria-hidden="true" />
          </span>
        </div>
        <h1 className="text-2xl font-bold">{t("pageNotFound")}</h1>
        <p className="text-muted-foreground">{t("pageNotFoundDescription")}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="gradient">
            <Link href="/">{tNav("home")}</Link>
          </Button>
          <Button size="lg" variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {t("goBack")}
          </Button>
        </div>
      </div>
    </div>
  )
}
