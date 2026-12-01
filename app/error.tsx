"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { AlertTriangle, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations("errors")
  const tNav = useTranslations("navigation")

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div role="alert" className="page-enter flex max-w-md flex-col items-center gap-4 text-center">
        <span className="relative flex h-20 w-20 items-center justify-center">
          <span aria-hidden="true" className="absolute inset-0 animate-pulse rounded-full bg-destructive/10" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-destructive/20 bg-card shadow-soft">
            <AlertTriangle className="h-8 w-8 text-destructive" aria-hidden="true" />
          </span>
        </span>
        <h1 className="text-2xl font-bold">{t("somethingWentWrong")}</h1>
        <p className="text-muted-foreground">{t("somethingWentWrongDescription")}</p>
        <div className="mt-2 flex gap-3">
          <Button onClick={() => reset()} size="lg">
            <RotateCcw className="h-4 w-4" />
            {t("tryAgain")}
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/">{tNav("home")}</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
