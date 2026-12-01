import { getTranslations } from "next-intl/server"
import { HeroSection } from "@/components/home/hero-section"
import { FeatureSection } from "@/components/home/feature-section"
import {
  AiVisual,
  AttendanceVisual,
  ExamVisual,
  GamificationVisual,
  WhatsAppVisual,
} from "@/components/home/feature-visuals"
import { ParentReportVideoSlot } from "@/components/home/video-slot"
import { StudentsLinkSection } from "@/components/home/students-link-section"
import { CTASection } from "@/components/home/cta-section"

/**
 * Landing page for teachers and center owners. Section order is deliberate:
 * attendance & fees, exam bank, weekly parent report, gamification, AI.
 * Students are not recruited here: they arrive through their teacher's link.
 */
export default async function HomePage() {
  const t = await getTranslations("landing")
  const list = (section: "attendance" | "exams" | "parents" | "gamification" | "ai") => [
    t(`${section}.b1`),
    t(`${section}.b2`),
    t(`${section}.b3`),
  ]

  return (
    <div className="flex flex-col">
      <HeroSection />

      <FeatureSection
        id="features"
        eyebrow={t("attendance.eyebrow")}
        title={t("attendance.title")}
        description={t("attendance.desc")}
        bullets={list("attendance")}
        visual={<AttendanceVisual />}
      />
      <FeatureSection
        id="exams"
        tinted
        flip
        eyebrow={t("exams.eyebrow")}
        title={t("exams.title")}
        description={t("exams.desc")}
        bullets={list("exams")}
        visual={<ExamVisual />}
      />
      <FeatureSection
        id="parents"
        eyebrow={t("parents.eyebrow")}
        title={t("parents.title")}
        description={t("parents.desc")}
        bullets={list("parents")}
        visual={<WhatsAppVisual />}
        extra={<ParentReportVideoSlot />}
      />
      <FeatureSection
        id="gamification"
        tinted
        flip
        eyebrow={t("gamification.eyebrow")}
        title={t("gamification.title")}
        description={t("gamification.desc")}
        bullets={list("gamification")}
        visual={<GamificationVisual />}
      />
      <FeatureSection
        id="ai"
        eyebrow={t("ai.eyebrow")}
        title={t("ai.title")}
        description={t("ai.desc")}
        bullets={list("ai")}
        visual={<AiVisual />}
      />

      <StudentsLinkSection />
      <CTASection />
    </div>
  )
}
