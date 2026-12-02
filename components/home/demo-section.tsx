"use client"

import { useState } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DEMO_FORM_ENDPOINT, whatsappUrl } from "@/lib/site-config"
import { PHOTOS } from "@/lib/site-images"

type Status = "idle" | "sending" | "success" | "error"

const PHONE_RE = /^\+?[\d\s-]{10,16}$/

/**
 * "اطلب ديمو": the primary conversion point.
 * With NEXT_PUBLIC_DEMO_FORM_ENDPOINT set it POSTs JSON { name, phone, center, source }.
 * Without it the details open WhatsApp pre-filled, so a request is never lost
 * and no backend or database change is needed.
 */
export function DemoSection() {
  const t = useTranslations("landing.demo")
  const photo = PHOTOS.parentWhatsapp
  const [status, setStatus] = useState<Status>("idle")
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    const phone = String(form.get("phone") ?? "").trim()
    const center = String(form.get("center") ?? "").trim()
    const trap = String(form.get("website") ?? "") // honeypot: real users never fill it

    const next: { name?: string; phone?: string } = {}
    if (name.length < 2) next.name = t("nameRequired")
    if (!PHONE_RE.test(phone)) next.phone = t("phoneInvalid")
    setErrors(next)
    if (next.name || next.phone) return
    if (trap) return setStatus("success")

    if (!DEMO_FORM_ENDPOINT) {
      window.open(whatsappUrl(t("whatsappMessage", { name, center: center || "-", phone })), "_blank", "noopener,noreferrer")
      return setStatus("success")
    }

    setStatus("sending")
    try {
      const res = await fetch(DEMO_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, phone, center, source: "landing" }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  const field =
    "mt-1.5 block min-h-12 w-full rounded-lg border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

  return (
    <section id="demo" className="scroll-mt-16 bg-primary text-primary-foreground">
      <div className="container grid items-center gap-8 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          {photo && (
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              sizes="(min-width: 1024px) 520px, 100vw"
              loading="lazy"
              className="mb-7 h-44 w-full rounded-xl object-cover sm:h-56 lg:h-52"
              style={{ aspectRatio: photo.ratio }}
            />
          )}
          <h2 className="mb-3 text-balance text-3xl font-bold sm:text-4xl">{t("title")}</h2>
          <p className="text-lg leading-relaxed text-primary-foreground/85">{t("desc")}</p>
          <a
            href={whatsappUrl(t("whatsappMessage", { name: "-", center: "-", phone: "-" }))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center font-semibold underline decoration-warm decoration-2 underline-offset-8 hover:text-primary-foreground/90"
          >
            {t("orWhatsapp")}
          </a>
        </div>

        <div className="rounded-2xl bg-card p-5 text-card-foreground shadow-elevated sm:p-7">
          {status === "success" ? (
            <div role="status" className="py-6 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-success" aria-hidden="true" />
              <p className="text-xl font-bold">{t("successTitle")}</p>
              <p className="mt-1 text-muted-foreground">{t("successDesc")}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="demo-name" className="font-semibold">{t("name")}</label>
                <input id="demo-name" name="name" type="text" autoComplete="name" required className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "demo-name-err" : undefined} />
                {errors.name && <p id="demo-name-err" className="mt-1 text-sm text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="demo-phone" className="font-semibold">{t("phone")}</label>
                <input id="demo-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required className={`${field} text-end`} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "demo-phone-err" : undefined} />
                {errors.phone && <p id="demo-phone-err" className="mt-1 text-sm text-destructive">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="demo-center" className="font-semibold">{t("center")}</label>
                <input id="demo-center" name="center" type="text" autoComplete="organization" className={field} />
              </div>
              {/* Honeypot, hidden from people and assistive tech */}
              <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {status === "error" && <p role="alert" className="text-sm text-destructive">{t("error")}</p>}

              <Button type="submit" size="xl" variant="warm" className="w-full" disabled={status === "sending"}>
                {status === "sending" ? t("sending") : t("submit")}
              </Button>
              <p className="text-center text-xs text-muted-foreground">{t("privacy")}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
