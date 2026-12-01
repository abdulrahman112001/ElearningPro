import { unstable_cache } from "next/cache"
import { db } from "@/lib/db"
import type { CourseCardData } from "@/components/courses/course-card"

/**
 * Real data for the public home page. Read-only, public information only
 * (published courses, approved instructors, public reviews). Cached for five
 * minutes so a traffic spike on the landing page never turns into a database
 * spike, and any failure degrades to empty sections instead of a 500.
 */

export interface HomeCategory {
  id: string
  nameAr: string
  nameEn: string
  icon: string | null
  courseCount: number
}

export interface HomeInstructor {
  id: string
  name: string | null
  image: string | null
  headline: string | null
  courseCount: number
  studentCount: number
  rating: number
}

export interface HomeReview {
  id: string
  rating: number
  comment: string
  userName: string | null
  userImage: string | null
  courseTitleAr: string | null
  courseTitleEn: string
}

export interface HomeData {
  stats: { students: number; courses: number; instructors: number; certificates: number }
  courses: CourseCardData[]
  categories: HomeCategory[]
  instructors: HomeInstructor[]
  reviews: HomeReview[]
}

const EMPTY: HomeData = {
  stats: { students: 0, courses: 0, instructors: 0, certificates: 0 },
  courses: [],
  categories: [],
  instructors: [],
  reviews: [],
}

const published = { status: "PUBLISHED" as const }

async function loadHomeData(): Promise<HomeData> {
  try {
    const [students, courseCount, instructorCount, certificates, courses, categories, instructors, reviews] =
      await Promise.all([
        db.user.count({ where: { role: "STUDENT", isBlocked: false } }),
        db.course.count({ where: published }),
        db.user.count({ where: { role: "INSTRUCTOR", isBlocked: false, courses: { some: published } } }),
        db.certificate.count(),
        db.course.findMany({
          where: published,
          orderBy: [{ isFeatured: "desc" }, { totalStudents: "desc" }, { createdAt: "desc" }],
          take: 8,
          select: {
            id: true,
            slug: true,
            titleAr: true,
            titleEn: true,
            thumbnail: true,
            level: true,
            price: true,
            discountPrice: true,
            totalDuration: true,
            averageRating: true,
            totalReviews: true,
            totalStudents: true,
            totalLessons: true,
            category: { select: { nameAr: true, nameEn: true } },
            instructor: { select: { name: true, image: true } },
          },
        }),
        db.category.findMany({
          where: { parentId: null, isActive: true },
          orderBy: { position: "asc" },
          take: 12,
          select: {
            id: true,
            nameAr: true,
            nameEn: true,
            icon: true,
            _count: { select: { courses: { where: published } } },
            children: { select: { _count: { select: { courses: { where: published } } } } },
          },
        }),
        db.user.findMany({
          where: { role: "INSTRUCTOR", isBlocked: false, courses: { some: published } },
          select: {
            id: true,
            name: true,
            image: true,
            headline: true,
            courses: { where: published, select: { averageRating: true, totalStudents: true } },
          },
          take: 24,
        }),
        db.review.findMany({
          where: { rating: { gte: 4 }, course: published },
          orderBy: { createdAt: "desc" },
          take: 12,
          select: {
            id: true,
            rating: true,
            comment: true,
            user: { select: { name: true, image: true } },
            course: { select: { titleAr: true, titleEn: true } },
          },
        }),
      ])

    return {
      stats: { students, courses: courseCount, instructors: instructorCount, certificates },
      courses: courses.map((c) => ({
        id: c.id,
        slug: c.slug,
        titleAr: c.titleAr,
        titleEn: c.titleEn,
        thumbnail: c.thumbnail,
        level: c.level,
        price: c.price,
        discountPrice: c.discountPrice,
        totalDuration: c.totalDuration,
        averageRating: c.averageRating,
        totalReviews: c.totalReviews,
        students: c.totalStudents,
        lessons: c.totalLessons,
        category: c.category,
        instructor: c.instructor,
      })),
      categories: categories
        .map((c) => ({
          id: c.id,
          nameAr: c.nameAr,
          nameEn: c.nameEn,
          icon: c.icon,
          courseCount: c._count.courses + c.children.reduce((sum, child) => sum + child._count.courses, 0),
        }))
        .filter((c) => c.courseCount > 0)
        .slice(0, 8),
      instructors: instructors
        .map((i) => {
          const studentCount = i.courses.reduce((sum, c) => sum + c.totalStudents, 0)
          const rated = i.courses.filter((c) => c.averageRating > 0)
          return {
            id: i.id,
            name: i.name,
            image: i.image,
            headline: i.headline,
            courseCount: i.courses.length,
            studentCount,
            rating: rated.length ? rated.reduce((sum, c) => sum + c.averageRating, 0) / rated.length : 0,
          }
        })
        .sort((a, b) => b.studentCount - a.studentCount || b.courseCount - a.courseCount)
        .slice(0, 4),
      // Only reviews with something to say; one-word comments make weak testimonials.
      reviews: reviews
        .filter((r) => r.comment.trim().length >= 25)
        .slice(0, 3)
        .map((r) => ({
          id: r.id,
          rating: r.rating,
          comment: r.comment.trim(),
          userName: r.user.name,
          userImage: r.user.image,
          courseTitleAr: r.course.titleAr,
          courseTitleEn: r.course.titleEn,
        })),
    }
  } catch (error) {
    console.error("Home data failed to load:", error)
    return EMPTY
  }
}

export const getHomeData = unstable_cache(loadHomeData, ["home-data-v1"], { revalidate: 300 })
