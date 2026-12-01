import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { HeroSection } from "@/components/home/hero-section"
import { NumbersStrip } from "@/components/home/numbers-strip"
import { FeatureSection } from "@/components/home/feature-section"
import { SavingsTable } from "@/components/home/savings-table"
import { InsideTabs } from "@/components/home/inside-tabs"
import { ObjectionsSection } from "@/components/home/objections-section"
import { StudentsLinkSection } from "@/components/home/students-link-section"
import { FounderNote } from "@/components/home/founder-note"
import { DemoSection } from "@/components/home/demo-section"
import { ParentReportVideoSlot } from "@/components/home/video-slot"
import { ResponsiveShot } from "@/components/marketing/responsive-shot"
import { SCREENSHOTS } from "@/lib/site-images"

/**
 * Landing page for teachers and center owners. Approved section order:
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
      <NumbersStrip />

      <FeatureSection
        id="features"
        eyebrow={t("attendance.eyebrow")}
        title={t("attendance.title")}
        description={t("attendance.desc")}
        bullets={list("attendance")}
        visual={<ResponsiveShot shot={SCREENSHOTS.attendance} />}
      />
      <FeatureSection
        id="exams"
        tinted
        flip
        eyebrow={t("exams.eyebrow")}
        title={t("exams.title")}
        description={t("exams.desc")}
        bullets={list("exams")}
        visual={<ResponsiveShot shot={SCREENSHOTS.examResults} />}
      />
      <FeatureSection
        id="parents"
        eyebrow={t("parents.eyebrow")}
        title={t("parents.title")}
        description={t("parents.desc")}
        bullets={list("parents")}
        visual={
          <Image
            src={SCREENSHOTS.whatsappReport.src}
            width={SCREENSHOTS.whatsappReport.width}
            height={SCREENSHOTS.whatsappReport.height}
            alt={SCREENSHOTS.whatsappReport.alt}
            sizes="(min-width: 1024px) 340px, 80vw"
            loading="lazy"
            className="mx-auto h-auto w-full max-w-[20rem]"
          />
        }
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
        visual={<ResponsiveShot shot={SCREENSHOTS.leaderboard} />}
      />
      <FeatureSection
        id="ai"
        eyebrow={t("ai.eyebrow")}
        title={t("ai.title")}
        description={t("ai.desc")}
        bullets={list("ai")}
        visual={<ResponsiveShot shot={SCREENSHOTS.questionBank} />}
      />

      <SavingsTable />
      <InsideTabs />

      {/*
        TESTIMONIAL (kept commented out on purpose: never publish an invented quote).
        When a real center owner sends a quote, his name, center, city and photo,
        add a <TestimonialBlock /> here and render it between InsideTabs and
        ObjectionsSection. Do not ship placeholder text.
      */}

      <ObjectionsSection />
      <StudentsLinkSection />
      <FounderNote />
      <DemoSection />
    </div>
  )
}
