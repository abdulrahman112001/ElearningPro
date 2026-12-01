"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/motion/magnetic"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"

export function CTASection() {
  const t = useTranslations()

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <Reveal y={36} duration={1}>
          <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 p-8 text-center text-white shadow-glow-lg md:p-16">
            {/* Drifting light + dotted texture */}
            <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 -z-10">
              <span className="aurora-blob" style={{ width: "28rem", height: "28rem", top: "-10rem", insetInlineStart: "10%", background: "radial-gradient(closest-side, rgba(255,255,255,.28), transparent)", animation: "aurora-a 18s ease-in-out infinite alternate" }} />
              <span className="aurora-blob" style={{ width: "24rem", height: "24rem", bottom: "-12rem", insetInlineEnd: "5%", background: "radial-gradient(closest-side, rgba(255,255,255,.22), transparent)", animation: "aurora-b 22s ease-in-out infinite alternate" }} />
            </div>
            <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />

            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>{t("home.cta.badge")}</span>
              </div>

              <TextReveal
                as="h2"
                trigger="scroll"
                text={t("home.cta.title")}
                className="mx-auto mb-6 block max-w-3xl text-balance text-3xl font-bold leading-snug md:text-5xl"
              />

              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/85 md:text-xl">{t("home.cta.subtitle")}</p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Magnetic>
                  <Button size="xl" variant="secondary" className="shadow-elevated" asChild>
                    <Link href="/register">
                      {t("auth.register")}
                      <ArrowRight className="h-5 w-5 rtl:rotate-180" />
                    </Link>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button size="xl" variant="outline" className="border-white/80 bg-transparent text-white hover:bg-white hover:text-primary" asChild>
                    <Link href="/courses">{t("hero.exploreCoures")}</Link>
                  </Button>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
