"use client"

import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { Reveal } from "@/components/motion/reveal"
import { CourseCard } from "@/components/courses/course-card"

interface Course {
  id: string
  titleEn: string
  titleAr?: string | null
  slug: string
  descriptionEn?: string | null
  descriptionAr?: string | null
  thumbnail?: string | null
  price: number
  discountPrice?: number | null
  level: string
  language: string
  totalDuration?: number
  averageRating: number
  instructor: {
    id: string
    name: string | null
    image?: string | null
  }
  category: {
    id: string
    nameEn: string
    nameAr?: string | null
  }
  chapters: {
    lessons: { id: string }[]
  }[]
  _count: {
    enrollments: number
    reviews: number
  }
}

interface CoursesGridProps {
  courses: Course[]
  totalPages: number
  currentPage: number
}

export function CoursesGrid({
  courses,
  totalPages,
  currentPage,
}: CoursesGridProps) {
  const t = useTranslations("courses")
  const ta = useTranslations("a11y")
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams?.toString())
    params.set("page", page.toString())
    router.push(`${pathname}?${params.toString()}`)
  }

  if (courses.length === 0) {
    return (
      <EmptyState
        icon={BookOpen}
        title={t("noCourses")}
        description={t("noCoursesDescription")}
        action={<Button onClick={() => router.push("/courses")}>{t("clearFilters")}</Button>}
      />
    )
  }

  return (
    <div className="space-y-8">
      {/* Courses Grid. Keyed by the result set so a new filter replays the entrance. */}
      <Reveal
        key={courses.map((c) => c.id).join(",")}
        stagger={0.07}
        y={22}
        start="top 95%"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {courses.map((course, index) => (
          <div key={course.id} data-reveal-item>
            <CourseCard
              priority={index < 3}
              course={{
                id: course.id,
                slug: course.slug,
                titleAr: course.titleAr,
                titleEn: course.titleEn,
                thumbnail: course.thumbnail,
                level: course.level,
                price: course.price,
                discountPrice: course.discountPrice,
                totalDuration: course.totalDuration,
                averageRating: course.averageRating,
                totalReviews: course._count.reviews,
                students: course._count.enrollments,
                lessons: course.chapters.reduce((total, chapter) => total + chapter.lessons.length, 0),
                category: { nameAr: course.category.nameAr, nameEn: course.category.nameEn },
                instructor: { name: course.instructor.name, image: course.instructor.image },
              }}
            />
          </div>
        ))}
      </Reveal>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label={ta("previousPage")}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((page) => {
              // Show first, last, and pages around current
              return (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
              )
            })
            .map((page, index, array) => {
              // Add ellipsis
              const showEllipsisBefore =
                index > 0 && page - array[index - 1] > 1

              return (
                <div key={page} className="flex items-center gap-2">
                  {showEllipsisBefore && (
                    <span className="px-2 text-muted-foreground">...</span>
                  )}
                  <Button
                    variant={page === currentPage ? "gradient" : "outline"}
                    size="icon"
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </Button>
                </div>
              )
            })}

          <Button
            variant="outline"
            size="icon"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label={ta("nextPage")}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
