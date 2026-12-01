"use client"

import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { Clock, PlayCircle, Star, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { CourseCover } from "@/components/courses/course-cover"
import { cn, formatDuration, formatPrice } from "@/lib/utils"

export interface CourseCardData {
  id: string
  slug: string
  titleAr?: string | null
  titleEn: string
  thumbnail?: string | null
  level: string
  price: number
  discountPrice?: number | null
  totalDuration?: number | null
  averageRating: number
  totalReviews: number
  students: number
  lessons: number
  category: { nameAr?: string | null; nameEn: string }
  instructor: { name: string | null; image?: string | null }
}

const LEVEL_STYLES: Record<string, string> = {
  BEGINNER: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  INTERMEDIATE: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  ADVANCED: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  ALL_LEVELS: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
}

/**
 * The one course card used by the home page, the catalogue and related lists:
 * cover (real image or generated artwork), spotlight + tilt on hover, and a
 * consistent price/duration format taken from lib/utils.
 */
export function CourseCard({ course, className, priority }: { course: CourseCardData; className?: string; priority?: boolean }) {
  const t = useTranslations("courses")
  const locale = useLocale()
  const isEn = locale === "en"

  const title = (isEn ? course.titleEn || course.titleAr : course.titleAr || course.titleEn) ?? ""
  const categoryName = (isEn ? course.category.nameEn || course.category.nameAr : course.category.nameAr || course.category.nameEn) ?? ""
  const onSale = course.discountPrice != null && course.discountPrice > 0 && course.discountPrice < course.price
  const discountPercent = onSale ? Math.round((1 - (course.discountPrice as number) / course.price) * 100) : 0
  const levelText: Record<string, string> = {
    BEGINNER: t("beginner"),
    INTERMEDIATE: t("intermediate"),
    ADVANCED: t("advanced"),
    ALL_LEVELS: t("allLevels"),
  }
  const numbers = new Intl.NumberFormat(isEn ? "en-US" : "ar-EG")

  return (
    <Link
      href={`/courses/${course.slug}`}
      className={cn("group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
    >
      <SpotlightCard
        tilt={3}
        className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-elevated"
      >
        <div className="relative">
          <CourseCover seed={course.slug} thumbnail={course.thumbnail} alt={title} priority={priority} />

          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <Badge className={cn("border-0 shadow-sm", LEVEL_STYLES[course.level] ?? LEVEL_STYLES.BEGINNER)}>
              {levelText[course.level] ?? levelText.BEGINNER}
            </Badge>
            {onSale && <Badge variant="destructive" className="shadow-sm">-{discountPercent}%</Badge>}
          </div>

          {/* Play affordance appears on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/20 group-hover:opacity-100"
          >
            <span className="flex h-14 w-14 scale-75 items-center justify-center rounded-full bg-white/90 text-primary shadow-floating backdrop-blur transition-transform duration-300 group-hover:scale-100">
              <PlayCircle className="h-7 w-7" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <p className="mb-1.5 text-xs font-semibold text-primary">{categoryName}</p>
          <h3 className="mb-3 line-clamp-2 min-h-[2.75rem] font-semibold leading-snug transition-colors group-hover:text-primary">
            {title}
          </h3>

          <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              {numbers.format(course.lessons)} {t("lessons")}
            </span>
            {!!course.totalDuration && (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {formatDuration(course.totalDuration, locale)}
              </span>
            )}
          </div>

          <div className="mb-4 flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Star className="star-filled h-4 w-4 fill-current" aria-hidden="true" />
              <span className="font-semibold">{course.averageRating.toFixed(1)}</span>
              <span className="text-muted-foreground">({numbers.format(course.totalReviews)})</span>
            </span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Users className="h-4 w-4" aria-hidden="true" />
              {numbers.format(course.students)}
            </span>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4">
            <div className="flex min-w-0 items-center gap-2">
              <Avatar className="h-7 w-7">
                <AvatarImage src={course.instructor.image || ""} alt="" />
                <AvatarFallback className="text-xs">{(course.instructor.name || "").charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="max-w-[8rem] truncate text-sm text-muted-foreground">{course.instructor.name}</span>
            </div>

            <div className="flex shrink-0 items-baseline gap-2">
              {course.price === 0 ? (
                <span className="text-lg font-bold text-success">{t("free")}</span>
              ) : onSale ? (
                <>
                  <span className="text-lg font-bold">{formatPrice(course.discountPrice as number, "EGP", locale)}</span>
                  <span className="text-xs text-muted-foreground line-through">{formatPrice(course.price, "EGP", locale)}</span>
                </>
              ) : (
                <span className="text-lg font-bold">{formatPrice(course.price, "EGP", locale)}</span>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  )
}
