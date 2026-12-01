"use client"

import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { Star } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Reveal } from "@/components/motion/reveal"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { CourseCover } from "@/components/courses/course-cover"
import { formatPrice } from "@/lib/utils"

interface Course {
  id: string
  titleEn: string
  titleAr?: string
  slug: string
  thumbnail?: string | null
  price: number
  discountPrice?: number | null
  averageRating: number
  instructor: {
    id: string
    name: string | null
    image?: string | null
  }
  _count: {
    enrollments: number
    reviews: number
  }
}

interface RelatedCoursesProps {
  courses: Course[]
}

export function RelatedCourses({ courses }: RelatedCoursesProps) {
  const t = useTranslations("courses")
  const locale = useLocale()

  return (
    <section className="mt-16">
      <h2 className="mb-6 text-2xl font-bold">{t("relatedCourses")}</h2>

      <Reveal stagger={0.08} y={24} start="top 95%" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((course) => {
          const title = (locale === "en" ? course.titleEn || course.titleAr : course.titleAr || course.titleEn) ?? ""
          return (
            <div key={course.id} data-reveal-item>
              <Link
                href={`/courses/${course.slug}`}
                className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <SpotlightCard tilt={3} className="h-full rounded-xl">
                  <Card className="h-full overflow-hidden transition-[box-shadow,border-color] duration-300 group-hover:border-primary/40 group-hover:shadow-elevated">
                    <CourseCover seed={course.slug} thumbnail={course.thumbnail} alt={title} sizes="(min-width: 1024px) 25vw, 50vw" />

                    <CardContent className="p-4">
                      <h3 className="line-clamp-2 font-semibold transition-colors group-hover:text-primary">{title}</h3>

                      <div className="mt-2 flex items-center gap-2">
                        <span className="flex items-center gap-1">
                          <Star className="star-filled h-4 w-4 fill-current" aria-hidden="true" />
                          <span className="text-sm font-medium">{course.averageRating.toFixed(1)}</span>
                        </span>
                        <span className="text-sm text-muted-foreground">({course._count.reviews})</span>
                      </div>
                    </CardContent>

                    <CardFooter className="flex items-center justify-between p-4 pt-0">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={course.instructor.image || ""} alt="" />
                          <AvatarFallback className="text-xs">{course.instructor.name?.charAt(0) || "?"}</AvatarFallback>
                        </Avatar>
                        <span className="max-w-[80px] truncate text-xs text-muted-foreground">{course.instructor.name}</span>
                      </div>

                      <span className={course.price === 0 ? "font-bold text-success" : "font-bold"}>
                        {course.price === 0 ? t("free") : formatPrice(course.discountPrice || course.price, "EGP", locale)}
                      </span>
                    </CardFooter>
                  </Card>
                </SpotlightCard>
              </Link>
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}
