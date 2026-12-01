"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { ArrowRight, CheckCheck, MessageCircle, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AuroraBackground } from "@/components/motion/aurora-background"
import { Magnetic } from "@/components/motion/magnetic"
import { Parallax } from "@/components/motion/parallax"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"
import { AttendanceVisual } from "@/components/home/feature-visuals"
import { TEACHER_PLAN } from "@/lib/pricing"
import { whatsappUrl } from "@/lib/site-config"

// Canvas effect: separate chunk, desktop only (the component also checks at runtime).
const Particles = dynamic(() => import("@/components/motion/particles").then((m) => m.Particles), { ssr: false })

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.06-1.33A9.9 9.9 0 1 0 12.04 2Zm5.8 14.03c-.25.7-1.45 1.34-2 1.4-.5.05-1.13.07-1.82-.12a16.6 16.6 0 0 1-1.65-.61c-2.9-1.25-4.78-4.17-4.92-4.36-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.3.58-.37.78-.37h.56c.18 0 .43-.07.67.51.25.6.84 2.07.91 2.22.07.15.12.32.02.51-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.15 1.02 2.12 1.34 2.42 1.49.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
    </svg>
  )
}

export function HeroSection() {
  const t = useTranslations("landing.hero")

  const chips = [
    { icon: MessageCircle, label: t("chipReport") },
    { icon: Wallet, label: t("chipFees") },
    { icon: CheckCheck, label: t("chipExam") },
  ]

  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-28">
      <AuroraBackground />
      <div aria-hidden="true" className="bg-grid-brand bg-grid-fade pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden lg:block">
        <Particles />
      </div>

      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-start">
            <Reveal y={16} duration={0.7}>
              <span className="eyebrow mx-auto mb-6 lg:mx-0">{t("badge")}</span>
            </Reveal>

            {/* Exact headline copy: main clause large, the list of what it covers beneath */}
            <h1 className="mb-6 text-balance">
              <TextReveal
                as="span"
                text={t("titleMain")}
                wordClassName="gradient-text"
                delay={0.1}
                className="block text-4xl font-extrabold leading-[1.3] md:text-5xl lg:text-[3.25rem]"
              />
              <TextReveal
                as="span"
                text={t("titleSub")}
                delay={0.5}
                className="mt-3 block text-xl font-semibold leading-relaxed text-foreground/85 md:text-2xl"
              />
            </h1>

            <Reveal y={18} delay={0.7} duration={0.8}>
              <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                <Magnetic>
                  <Button size="xl" variant="gradient" className="w-full shadow-glow-lg sm:w-auto" asChild>
                    <Link href="/register?role=instructor">
                      {t("ctaTeacher")}
                      <ArrowRight className="h-5 w-5 rtl:rotate-180" />
                    </Link>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button
                    size="xl"
                    className="btn-shine w-full bg-[#25D366] text-white shadow-sm hover:bg-[#1fb857] sm:w-auto"
                    asChild
                  >
                    <a href={whatsappUrl(t("whatsappMessage"))} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="!size-5" />
                      {t("ctaWhatsapp")}
                    </a>
                  </Button>
                </Magnetic>
              </div>
              <p className="mt-4 text-sm font-medium text-muted-foreground">{t("trialNote", { days: TEACHER_PLAN.trialDays })}</p>
            </Reveal>
          </div>

          {/* Visual: a session sheet with floating feature chips (desktop) */}
          <Reveal y={36} delay={0.3} duration={1.1} className="relative hidden lg:block">
            <div className="relative mx-auto max-w-md">
              <div aria-hidden="true" className="absolute inset-4 rotate-3 rounded-[2rem] bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-fuchsia-500/20 blur-xl" />
              <div className="animate-float-slow relative">
                <AttendanceVisual compact />
              </div>
              {chips.map(({ icon: Icon, label }, i) => {
                const spots = ["-start-10 top-[12%]", "-end-8 top-[44%]", "start-8 -bottom-6"]
                return (
                  <Parallax key={label} distance={i === 1 ? 90 : 50} className={`absolute ${spots[i]}`}>
                    <div className={i % 2 ? "animate-float" : "animate-float-slow"}>
                      <div className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3 shadow-elevated">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="pe-1 text-sm font-semibold">{label}</span>
                      </div>
                    </div>
                  </Parallax>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
