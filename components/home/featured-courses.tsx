"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { SectionHeader } from "@/components/home/section-header"
import { Reveal } from "@/components/motion/reveal"
import { CourseCard, type CourseCardData } from "@/components/courses/course-card"

export function FeaturedCourses({ courses }: { courses: CourseCardData[] }) {
  const t = useTranslations()

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          eyebrow={t("home.featured.eyebrow")}
          title={t("home.featured.title")}
          subtitle={t("home.featured.subtitle")}
          action={courses.length > 0 ? { href: "/courses", label: t("common.seeAll") } : undefined}
        />

        {courses.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title={t("home.featured.emptyTitle")}
            description={t("home.featured.emptyDescription")}
            action={
              <Button asChild>
                <Link href="/register">{t("auth.register")}</Link>
              </Button>
            }
          />
        ) : (
          <Reveal stagger={0.08} y={28} className="flex flex-wrap justify-center gap-6">
            {courses.slice(0, 4).map((course) => (
              <div key={course.id} data-reveal-item className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
                <CourseCard course={course} />
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  )
}
